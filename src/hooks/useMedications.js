import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "../auth/useAuth";
import { medicationsRepository } from "../services/repositories/medicationsRepository.js";

const PAGE_SIZE = 50;

function getErrorCode(error) {
  return typeof error?.code === "string" ? error.code : "unknown";
}

function getUserMessage(error, operation) {
  const code = getErrorCode(error);

  if (code === "invalid-medication") return error.message;
  if (code === "not-found") {
    return "That medication could not be found or may no longer be available.";
  }
  if (code.includes("unauthenticated")) {
    return "Your sign-in has expired. Sign in again to access your medication list.";
  }
  if (code.includes("permission-denied")) {
    return "Your account could not access this medication list. Sign in again and retry.";
  }
  if (
    code.includes("unavailable") ||
    code.includes("network") ||
    code.includes("timeout") ||
    code.includes("database-authentication") ||
    code.includes("database-permission")
  ) {
    return "We couldn't connect to your medication list. Check your connection and try again.";
  }

  const messages = {
    load: "We couldn't load your medication list. Please try again.",
    save: "We couldn't save that medication. Please review the details and try again.",
    update: "We couldn't update that medication. Please try again.",
    delete: "We couldn't remove that medication. Please try again.",
  };
  return messages[operation] || "We couldn't complete that request. Please try again.";
}

function logFailure(operation, error) {
  console.error(`Medication ${operation} failed.`, {
    code: getErrorCode(error),
  });
}

export function useMedications() {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.uid;
  const requestId = useRef(0);
  const [medications, setMedications] = useState([]);
  const [dataOwnerId, setDataOwnerId] = useState(null);
  const [resolvedOwnerId, setResolvedOwnerId] = useState(null);
  const [errorOwnerId, setErrorOwnerId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextOffset, setNextOffset] = useState(0);
  const [error, setError] = useState("");

  const loadPage = useCallback(async (offset = 0, append = false) => {
    if (!userId) return false;

    const currentRequestId = ++requestId.current;
    setResolvedOwnerId(userId);
    setError("");
    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
      setIsLoadingMore(false);
    }

    try {
      const page = await medicationsRepository.list({
        limit: PAGE_SIZE,
        offset,
      });

      if (currentRequestId !== requestId.current) return false;
      setDataOwnerId(userId);
      setMedications((current) => (
        append ? [...current, ...page.data] : page.data
      ));
      setHasMore(page.hasMore);
      setNextOffset(offset + page.data.length);
      return true;
    } catch (loadError) {
      if (currentRequestId === requestId.current) {
        setResolvedOwnerId(userId);
        setErrorOwnerId(userId);
        logFailure("load", loadError);
        setError(getUserMessage(loadError, "load"));
      }
      return false;
    } finally {
      if (currentRequestId === requestId.current) {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    }
  }, [userId]);

  useEffect(() => {
    if (authLoading) return undefined;

    if (!userId) {
      requestId.current += 1;
      return undefined;
    }

    let active = true;
    queueMicrotask(() => {
      if (active) void loadPage(0);
    });
    return () => {
      active = false;
      requestId.current += 1;
    };
  }, [authLoading, userId, loadPage]);

  const runMutation = useCallback(async (operation, action) => {
    if (!userId) {
      setErrorOwnerId(userId);
      setError("Sign in again to manage your medication list.");
      return false;
    }

    setError("");
    setErrorOwnerId(userId);
    setIsSaving(true);
    try {
      await action();
      await loadPage(0);
      return true;
    } catch (mutationError) {
      logFailure(operation, mutationError);
      setError(getUserMessage(mutationError, operation));
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [loadPage, userId]);

  const createMedication = useCallback(
    (input) => runMutation(
      "save",
      () => medicationsRepository.create(input),
    ),
    [runMutation],
  );

  const updateMedication = useCallback(
    (id, input) => runMutation(
      "update",
      () => medicationsRepository.update(id, input),
    ),
    [runMutation],
  );

  const deleteMedication = useCallback(
    (id) => runMutation(
      "delete",
      () => medicationsRepository.delete(id),
    ),
    [runMutation],
  );

  const loadMore = useCallback(() => {
    if (!hasMore || isLoading || isLoadingMore || isSaving) {
      return Promise.resolve(false);
    }
    return loadPage(nextOffset, true);
  }, [hasMore, isLoading, isLoadingMore, isSaving, loadPage, nextOffset]);

  const refresh = useCallback(() => loadPage(0), [loadPage]);

  const visibleMedications = dataOwnerId === userId ? medications : [];
  const visibleError = errorOwnerId === userId ? error : "";
  const currentUserIsLoading = Boolean(userId) && (
    isLoading || resolvedOwnerId !== userId
  );
  const currentUserHasMore = dataOwnerId === userId && hasMore;
  const currentUserIsLoadingMore = dataOwnerId === userId && isLoadingMore;

  return {
    medications: visibleMedications,
    isLoading: currentUserIsLoading,
    isLoadingMore: currentUserIsLoadingMore,
    isSaving,
    hasMore: currentUserHasMore,
    error: visibleError,
    createMedication,
    updateMedication,
    deleteMedication,
    loadMore,
    refresh,
  };
}
