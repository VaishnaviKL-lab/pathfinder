
import { supabase } from "./supabase-config.js";

export async function initializeHomeAuth() {
    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const greeting = document.getElementById("studentGreeting");
    const logoutButton = document.getElementById("logoutButton");

    // Make sure the shared navbar has loaded.
    if (!loginLink || !signupLink || !greeting || !logoutButton) {
        console.error("Navbar authentication elements were not found.");
        return;
    }

    async function checkLogin() {
        const {
            data: { user },
            error
        } = await supabase.auth.getUser();

        if (error || !user) {
            loginLink.style.display = "inline-block";
            signupLink.style.display = "inline-block";
            greeting.style.display = "none";
            logoutButton.style.display = "none";
            return;
        }

        const name = user.user_metadata?.full_name || "Student";

        greeting.textContent = `Welcome, ${name}!`;

        loginLink.style.display = "none";
        signupLink.style.display = "none";
        greeting.style.display = "inline-block";
        logoutButton.style.display = "inline-block";
    }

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

        window.location.reload();
    });

    await checkLogin();
}
