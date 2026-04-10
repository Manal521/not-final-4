// ---------------- Firebase Imports ----------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { 
    getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signOut, signInWithPopup, GoogleAuthProvider, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";

// ---------------- Firebase Config ----------------
const firebaseConfig = {
    apiKey: "AIzaSyCTSFBNTJJCijfSf3IPujjE0OyeDI4NG90",
    authDomain: "auth-373e7.firebaseapp.com",
    projectId: "auth-373e7",
    storageBucket: "auth-373e7.firebasestorage.app",
    messagingSenderId: "682820014881",
    appId: "1:682820014881:web:a5b7ed182a1505d2136460",
    measurementId: "G-5GFHBQN0J8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ---------------- Helper Functions ----------------
function redirectTo(page) {
    window.location.href = page;
}

function showAlert(message) {
    // You can later replace alert with modal or toast for better UX
    alert(message);
}

function handleFirebaseError(error) {
    const msg = error.code;
    if (msg.includes("auth/email-already-in-use")) showAlert("This email is already registered!");
    else if (msg.includes("auth/invalid-email")) showAlert("Invalid email address!");
    else if (msg.includes("auth/wrong-password")) showAlert("Incorrect password!");
    else if (msg.includes("auth/user-not-found")) showAlert("No user found with this email!");
    else showAlert(error.message);
}

// ---------------- Signup ----------------
document.getElementById("signup-btn")?.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value.trim();

    if (!email || !password) return showAlert("Please fill all fields!");
    if (password.length < 6) return showAlert("Password must be at least 6 characters!");

    createUserWithEmailAndPassword(auth, email, password)
        .then(() => {
            showAlert("Sign Up Successful!");
            redirectTo("food.html");
        })
        .catch(handleFirebaseError);
});

// ---------------- Login ----------------
document.getElementById("login-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!email || !password) return showAlert("Please fill all fields!");

    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            showAlert("Login Successful!");
            redirectTo("food.html");
        })
        .catch(handleFirebaseError);
});

// ---------------- Google Sign-In ----------------
document.getElementById("google-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    signInWithPopup(auth, provider)
        .then(() => {
            showAlert("Login Successful!");
            redirectTo("food.html");
        })
        .catch(handleFirebaseError);
});

// ---------------- Logout ----------------
document.getElementById("logout-btn")?.addEventListener("click", () => {
    signOut(auth)
        .then(() => {
            showAlert("Logged Out Successfully!");
            redirectTo("index.html");
        })
        .catch(handleFirebaseError);
});

// ---------------- Show User Email on Welcome Page ----------------
onAuthStateChanged(auth, (user) => {
    if (user && window.location.pathname.includes("food.html")) {
        document.getElementById("user-email").textContent = user.email;
    } else if (!user && window.location.pathname.includes("food.html")) {
        redirectTo("index.html");
    }
});