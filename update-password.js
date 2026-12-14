
import { supabase } from "./supabase-config.js";

const form = document.getElementById("updatePasswordForm");
const message = document.getElementById("updateMessage");
const button = document.getElementById("updateButton");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    button.disabled = true;
    button.textContent = "Updating...";
    message.textContent = "";

    try {
        const { data: { session }, error: sessionError } =
            await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
            throw new Error("Your reset link may have expired. Please request a new one.");
        }

        const { error } = await supabase.auth.updateUser({
            password: password
        });

        if (error) throw error;

        message.textContent = "Password updated successfully! You can now log in.";

        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);

    } catch (error) {
        message.textContent = error.message;
    } finally {
        button.disabled = false;
        button.textContent = "Update password →";
    }
});
