
import { supabase } from "./supabase-config.js";

export async function initializeHomeAuth() {

    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const greeting = document.getElementById("studentGreeting");
    const logoutButton = document.getElementById("logoutButton");

    if (!loginLink || !signupLink) {
        console.error("Login or signup navbar elements not found.");
        return;
    }

    // Update navbar according to login status
    function updateNavbar(user) {

        if (user) {

            const name =
                user.user_metadata?.full_name || "Student";

            loginLink.style.display = "none";
            signupLink.style.display = "none";

            if (greeting) {
                greeting.textContent = `Welcome, ${name}!`;
                greeting.style.display = "inline-block";
            }

            if (logoutButton) {
                logoutButton.style.display = "inline-block";
            }

        } else {

            loginLink.style.display = "inline-block";
            signupLink.style.display = "inline-block";

            if (greeting) {
                greeting.style.display = "none";
            }

            if (logoutButton) {
                logoutButton.style.display = "none";
            }
        }
    }

    // Listen for login and logout events
    supabase.auth.onAuthStateChange((_event, session) => {
        updateNavbar(session?.user ?? null);
    });

    // Check existing login session
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error("Could not retrieve login session:", error.message);
        updateNavbar(null);
        return;
    }

    updateNavbar(data.session?.user ?? null);

    // Logout functionality
    if (logoutButton) {

        logoutButton.addEventListener("click", async () => {

            logoutButton.disabled = true;
            logoutButton.textContent = "Logging out...";

            const { error } = await supabase.auth.signOut();

            if (error) {
                alert(error.message);
                logoutButton.disabled = false;
                logoutButton.textContent = "Logout";
                return;
            }

            window.location.href = "index.html";
        });
    }
}

// IMPORTANT: Actually start the authentication system!
initializeHomeAuth();
