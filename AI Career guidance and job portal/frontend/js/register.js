// ==========================
// Show / Hide Password
// ==========================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// ==========================
// Password Strength
// ==========================

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

password.addEventListener("keyup", function () {

    let pass = password.value;

    let strength = 0;

    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[!@#$%^&*]/.test(pass)) strength++;

    switch (strength) {

        case 1:

            strengthFill.style.width = "25%";
            strengthFill.style.background = "#ff3b30";
            strengthText.innerHTML = "Weak Password";

            break;

        case 2:

            strengthFill.style.width = "50%";
            strengthFill.style.background = "#ff9500";
            strengthText.innerHTML = "Medium Password";

            break;

        case 3:

            strengthFill.style.width = "75%";
            strengthFill.style.background = "#ffd60a";
            strengthText.innerHTML = "Good Password";

            break;

        case 4:

            strengthFill.style.width = "100%";
            strengthFill.style.background = "#32d74b";
            strengthText.innerHTML = "Strong Password";

            break;

        default:

            strengthFill.style.width = "0";
            strengthText.innerHTML = "Password Strength";

    }

});

// ==========================
// Register Validation
// ==========================

document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const role = document.querySelector("input[name='role']:checked").value;

    if(fullname === ""){

        alert("Enter Full Name");
        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Enter Valid Email Address");
        return;

    }

    if(!/^[0-9]{10}$/.test(phone)){

        alert("Enter Valid Mobile Number");
        return;

    }

    if(password.length < 8){

        alert("Password must contain minimum 8 characters");
        return;

    }

    if(password !== confirmPassword){

        alert("Passwords do not match");
        return;

    }

    if (role === "Recruiter") {

        const companyName = document.getElementById("companyName").value.trim();
        const registerButton = document.querySelector(".register-btn");

        if (companyName.length < 2) {
            alert("Enter your company name.");
            return;
        }

        registerButton.disabled = true;
        registerButton.textContent = "Creating Account...";

        const apiBase = window.getVpApiBase
            ? window.getVpApiBase()
            : (window.location.port === "8000"
                ? window.location.origin
                : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                    ? "http://127.0.0.1:8000"
                    : "https://ai-career-guidance-and-job-portal-1.onrender.com"));

        fetch(`${apiBase}/recruiter/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                company_name: companyName,
                recruiter_name: fullname,
                email,
                phone,
                password,
                company_location: (document.getElementById("companyLocation")?.value || "").trim() || "India"
            })
        })
            .then(async (response) => {
                const data = await response.json().catch(() => ({}));
                if (!response.ok) {
                    throw new Error(data.detail || "Recruiter registration failed.");
                }
                alert("Recruiter account created. Please log in.");
                window.location.href = "login.html";
            })
            .catch((error) => {
                alert(error.message || "Could not connect to the server.");
            })
            .finally(() => {
                registerButton.disabled = false;
                registerButton.textContent = "Create Account";
            });

        return;
    }

    const registerButton = document.querySelector(".register-btn");
    const apiBase = window.getVpApiBase
        ? window.getVpApiBase()
        : (window.location.port === "8000"
            ? window.location.origin
            : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                ? "http://127.0.0.1:8000"
                : "https://ai-career-guidance-and-job-portal-1.onrender.com"));

    registerButton.disabled = true;
    registerButton.textContent = "Creating Account...";

    fetch(`${apiBase}/students/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            full_name: fullname,
            email,
            phone,
            password,
            college: (document.getElementById("studentCollege")?.value || "").trim() || "Engineering College",
            department: (document.getElementById("studentDepartment")?.value || "").trim() || "CSE",
            year: (document.getElementById("studentYear")?.value || "").trim() || "Second Year"
        })
    })
        .then(async (response) => {
            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.detail || "Student registration failed.");
            }
            alert("🎉 Student account created in MySQL! Please log in.");
            window.location.href = "login.html";
        })
        .catch((error) => {
            alert(error.message || "Could not connect to the server.");
        })
        .finally(() => {
            registerButton.disabled = false;
            registerButton.textContent = "Create Account";
        });

});

const studentAcademicGroup = document.getElementById("studentAcademicGroup");
const recruiterCompanyGroup = document.getElementById("recruiterCompanyGroup");
const companyNameInput = document.getElementById("companyName");

document.querySelectorAll("input[name='role']").forEach((roleInput) => {
    roleInput.addEventListener("change", () => {
        const isRecruiter = roleInput.checked && roleInput.value === "Recruiter";
        if (recruiterCompanyGroup) recruiterCompanyGroup.hidden = !isRecruiter;
        if (studentAcademicGroup) studentAcademicGroup.hidden = isRecruiter;
        if (companyNameInput) companyNameInput.required = isRecruiter;
    });
});