
import { supabase } from "./supabase-config.js";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";
    loginMessage.textContent = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        // Authenticate student
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        const user = data.user;
        const metadata = user.user_metadata || {};

        // Create or update the student's profile
        const { error: profileError } = await supabase
            .from("profiles")
            .upsert({
                id: user.id,
                full_name: metadata.full_name || "",
                branch: metadata.branch || "",
                year: metadata.year || null
            });

        if (profileError) throw profileError;

        loginMessage.textContent = "Login successful! Welcome to Pathfinder.";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);

    } catch (error) {
        loginMessage.textContent = error.message;
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login →";
    }
});
