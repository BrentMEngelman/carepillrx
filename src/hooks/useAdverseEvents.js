import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getOpenFDAErrorMessage,
} from "../services/openfda/index.js";
import { adverseEventsRepository } from "../services/repositories/adverseEventsRepository.js";

const INITIAL_PAGE = {
  data: [],
  total: 0,
  limit: 10,
  skip: 0,
  lastUpdated: null,
};

function useAdverseEvents(fetchPage, options = {}) {
  const {
    enabled = true,
    debounceMs = 300,
    ...queryOptions
  } = options;
  const optionsKey = JSON.stringify(queryOptions);
  const stableOptions = useMemo(
    () => JSON.parse(optionsKey),
    [optionsKey],
  );
  const [page, setPage] = useState(INITIAL_PAGE);
  const [error, setError] = useState(null);
  const [requestNumber, setRequestNumber] = useState(0);
  const requestIdentity = `${optionsKey}:${requestNumber}`;
  const [settledRequest, setSettledRequest] = useState("");

  const refetch = useCallback(() => {
    setRequestNumber((number) => number + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let active = true;
    const timeout = setTimeout(() => {
      setError(null);
      fetchPage(stableOptions)
        .then((result) => {
          if (!active) return;
          setPage(result);
          setSettledRequest(requestIdentity);
        })
        .catch((requestError) => {
          if (!active || requestError?.code === "aborted") return;
          setPage(INITIAL_PAGE);
          setError(getOpenFDAErrorMessage(requestError));
          setSettledRequest(requestIdentity);
        });
    }, Math.max(0, Number(debounceMs) || 0));

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [
    enabled,
    debounceMs,
    fetchPage,
    requestIdentity,
    stableOptions,
  ]);

  const isCurrentRequestSettled = settledRequest === requestIdentity;
  const loading = enabled && !isCurrentRequestSettled;
  const currentError =
    enabled && isCurrentRequestSettled ? error : null;
  return {
    data: page.data,
    events: page.data,
    total: page.total,
    limit: page.limit,
    skip: page.skip,
    lastUpdated: page.lastUpdated,
    loading,
    error: currentError,
    empty:
      enabled &&
      !loading &&
      !currentError &&
      page.data.length === 0,
    refetch,
  };
}

export function useDrugAdverseEvents(options = {}) {
  const fetchPage = useCallback(
    (query) => adverseEventsRepository.getDrugAdverseEvents(query),
    [],
  );
  return useAdverseEvents(fetchPage, options);
}

export function useFoodAdverseEvents(options = {}) {
  const fetchPage = useCallback(
    (query) => adverseEventsRepository.getFoodAdverseEvents(query),
    [],
  );
  return useAdverseEvents(fetchPage, options);
}

export function useDeviceAdverseEvents(options = {}) {
  const fetchPage = useCallback(
    (query) => adverseEventsRepository.getDeviceAdverseEvents(query),
    [],
  );
  return useAdverseEvents(fetchPage, options);
}
