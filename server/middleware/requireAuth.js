export function createRequireAuth(verifyIdToken) {
  return async function requireAuth(req, res, next) {
    const authorization = req.get("authorization") || "";
    const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];

    if (!token) {
      res.status(401).json({
        error: {
          code: "unauthenticated",
          message: "Sign in to access this resource.",
        },
      });
      return;
    }

    try {
      const user = await verifyIdToken(token);
      if (!user?.uid) {
        res.status(401).json({
          error: {
            code: "unauthenticated",
            message: "Your sign-in could not be verified.",
          },
        });
        return;
      }
      req.user = user;
      next();
    } catch (error) {
      console.warn("Firebase ID token verification failed.", {
        code: error?.code || "token-verification-failed",
      });
      res.status(401).json({
        error: {
          code: "unauthenticated",
          message: "Your sign-in has expired. Sign in again and retry.",
        },
      });
    }
  };
}
