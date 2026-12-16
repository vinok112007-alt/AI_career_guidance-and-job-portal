(function () {
  const { request, setSession, showToast, escapeHtml } = window.VLSI_API;

  function showFormAlert(elId, msg, isSuccess = false) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.style.display = "flex";
    el.className = `alert-banner ${isSuccess ? "alert-success" : "alert-error"}`;
    el.textContent = msg;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        if (!email || !password) {
          showFormAlert("loginAlert", "Please enter both email and password.");
          return;
        }
        const btn = document.getElementById("loginSubmitBtn");
        btn.disabled = true;
        btn.textContent = "Signing in...";
        try {
          const res = await request("/auth/login", {
            method: "POST",
            skipAuthClear: true,
            body: JSON.stringify({ email, password }),
          });
          setSession(res.access_token, res.user);
          showToast("Welcome back! Redirecting to dashboard...", "success");
          window.location.href = "/dashboard.html";
        } catch (err) {
          showFormAlert("loginAlert", err.message || "Invalid credentials.");
        } finally {
          btn.disabled = false;
          btn.textContent = "Sign In";
        }
      });
    }

    const regForm = document.getElementById("registerForm");
    if (regForm) {
      regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const full_name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const college_name = document.getElementById("regCollege").value.trim() || "Engineering Institute";
        const department = document.getElementById("regDept").value.trim() || "ECE";
        const semester = Number(document.getElementById("regSemester").value);
        const target_role = document.getElementById("regRole").value;
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("regConfirm").value;

        if (full_name.length < 2) {
          showFormAlert("registerAlert", "Please enter your full name (at least 2 characters).");
          return;
        }
        if (!email.includes("@")) {
          showFormAlert("registerAlert", "Please enter a valid email address.");
          return;
        }
        if (password.length < 6) {
          showFormAlert("registerAlert", "Password must be at least 6 characters.");
          return;
        }
        if (password !== confirm) {
          showFormAlert("registerAlert", "Passwords do not match.");
          return;
        }

        const btn = document.getElementById("regSubmitBtn");
        btn.disabled = true;
        btn.textContent = "Creating account...";
        try {
          const res = await request("/auth/register", {
            method: "POST",
            skipAuthClear: true,
            body: JSON.stringify({
              full_name,
              email,
              password,
              college_name,
              department,
              semester,
              target_role,
            }),
          });
          setSession(res.access_token, res.user);
          showFormAlert("registerAlert", "Account created successfully! Redirecting...", true);
          setTimeout(() => {
            window.location.href = "/dashboard.html";
          }, 600);
        } catch (err) {
          showFormAlert("registerAlert", escapeHtml(err.message));
        } finally {
          btn.disabled = false;
          btn.textContent = "Create My VLSI Account";
        }
      });
    }
  });
})();

