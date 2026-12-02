import { createApp } from "../server/app.js";

const app = createApp();

export default function handler(req, res) {
  if (
    typeof req.url === "string" &&
    req.url !== "/api" &&
    !req.url.startsWith("/api/")
  ) {
    req.url = `/api${req.url.startsWith("/") ? "" : "/"}${req.url}`;
  }

  return app(req, res);
}
