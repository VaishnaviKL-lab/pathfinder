
import { supabase } from "./supabase-config.js";

const resetForm = document.getElementById("resetForm");
const resetMessage = document.getElementById("resetMessage");
const resetButton = document.getElementById("resetButton");

resetForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    resetButton.disabled = true;
    resetButton.textContent = "Sending...";
    resetMessage.textContent = "";

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(
            email,
            {
                redirectTo: window.location.origin + "/update-password.html"
            }
        );

        if (error) throw error;

        resetMessage.textContent =
            "If an account exists for this email, a reset link will be sent. Check your inbox.";

    } catch (error) {
        resetMessage.textContent = error.message;
    } finally {
        resetButton.disabled = false;
        resetButton.textContent = "Send reset link →";
    }
});
