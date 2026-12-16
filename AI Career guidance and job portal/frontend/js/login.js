// =======================================
// AI Career Guidance Portal
// login.js - Part 1
// =======================================

// -----------------------------
// Show / Hide Password
// -----------------------------

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    const type = passwordInput.getAttribute("type") === "password"
        ? "text"
        : "password";

    passwordInput.setAttribute("type", type);

    if (type === "password") {

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    } else {

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }

});

// -----------------------------
// API URLs
// -----------------------------

const API = {

    student: "http://127.0.0.1:8000/student/login",

    recruiter: "http://127.0.0.1:8000/recruiter/login",

    admin: "http://127.0.0.1:8000/admin/login"

};

// -----------------------------
// Login Form
// -----------------------------

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", loginUser);

async function loginUser(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const role = document.querySelector(
        'input[name="role"]:checked'
    ).value;

    if(email==="" || password===""){

        alert("Please fill all fields.");

        return;

    }

    const endpoint = API[role];

    const payload = {

        username: email,
        password: password

    };

    console.log("Role :", role);
    console.log("API :", endpoint);
    console.log(payload);

}
// =======================================
// Login API
// Part 2
// =======================================

async function loginUser(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const role = document.querySelector(
        'input[name="role"]:checked'
    ).value;

    const loginButton = document.querySelector(".login-btn");

    if(email==="" || password===""){

        alert("Please enter Email and Password");

        return;

    }

    loginButton.innerHTML="Logging In...";

    loginButton.disabled=true;

    try{

        const endpoint=API[role];

        const response=await fetch(endpoint,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                username:email,

                password:password

            })

        });

        const data=await response.json();

        if(response.ok){

            localStorage.setItem(
                "access_token",
                data.access_token
            );

            localStorage.setItem(
                "user_role",
                role
            );

            alert("Login Successful ✅");

            if(role==="student"){

                window.location.href="index.html";

            }

            else if(role==="recruiter"){

                window.location.href="recruiter-dashboard.html";

            }

            else{

                window.location.href="admin-dashboard.html";

            }

        }

        else{

            alert(data.detail || "Login Failed");

        }

    }

    catch(error){

        console.error(error);

        alert("Server Connection Failed");

    }

    finally{

        loginButton.innerHTML="Login";

        loginButton.disabled=false;

    }

}

document.querySelectorAll('input[name="role"]').forEach((radio) => {
    radio.addEventListener("change", () => {
        const emailField = document.getElementById("email");
        if (!emailField) return;
        if (radio.value === "admin" && radio.checked) {
            emailField.type = "text";
            emailField.placeholder = "Admin Username or Email";
        } else if (radio.checked) {
            emailField.type = "email";
            emailField.placeholder = "Email";
        }
    });
});