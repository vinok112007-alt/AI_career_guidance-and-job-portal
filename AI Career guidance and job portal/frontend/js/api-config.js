(function (w) {
  const PROD_API_URL = "https://ai-career-guidance-and-job-portal-1.onrender.com";
  const host = (w.location && w.location.hostname) || "";
  const port = (w.location && w.location.port) || "";
  const isLocalHost =
    host === "127.0.0.1" ||
    host === "localhost" ||
    host === "" ||
    w.location.protocol === "file:";

  const defaultBase =
    port === "8000"
      ? w.location.origin
      : isLocalHost
        ? "http://127.0.0.1:8000"
        : PROD_API_URL;

  w.VP_PROD_API_URL = PROD_API_URL;
  w.VP_API_BASE = w.VP_API_BASE || defaultBase;
  w.getVpApiBase = function () {
    return w.VP_API_BASE || defaultBase;
  };
  w.getVpApiBases = function () {
    if (!isLocalHost) return [w.VP_API_BASE || PROD_API_URL];
    const list = [];
    if (port === "8000") list.push(w.location.origin);
    if (!list.includes("http://127.0.0.1:8000")) list.push("http://127.0.0.1:8000");
    if (!list.includes("http://localhost:8000")) list.push("http://localhost:8000");
    return list;
  };
})(window);
