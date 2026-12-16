(function () {
  const TOKEN_KEY = "vlsi_learnhub_token";
  const USER_KEY = "vlsi_learnhub_user";
  const API_BASE = window.location.origin.startsWith("http")
    ? `${window.location.origin}/api`
    : "http://127.0.0.1:8001/api";

  function getToken() {
    return localStorage.getItem(TOKEN_KEY) || "";
  }

  function getStoredUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  }

  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  async function request(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (!(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }
    const token = getToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch (_) {
      data = { detail: text || "Unexpected server response" };
    }

    if (!res.ok) {
      if (res.status === 401 && token && !options.skipAuthClear) {
        clearSession();
      }
      const err = new Error(data.detail || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    if (type === "error") el.style.borderColor = "#f43f5e";
    if (type === "success") el.style.borderColor = "#10b981";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  window.VLSI_API = {
    API_BASE,
    getToken,
    getStoredUser,
    setSession,
    clearSession,
    request,
    escapeHtml,
    showToast,
  };
})();

