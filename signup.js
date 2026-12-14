
import { supabase } from "./supabase-config.js";

const signupForm = document.getElementById("signupForm");
const signupMessage = document.getElementById("signupMessage");
const signupButton = document.getElementById("signupButton");

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    signupButton.disabled = true;
    signupButton.textContent = "Creating account...";
    signupMessage.textContent = "";

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const branch = document.getElementById("branch").value;
    const year = Number(document.getElementById("year").value);
    const password = document.getElementById("password").value;

    try {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    branch,
                    year
                }
            }
        });

        if (error) throw error;

        // If email confirmation is disabled, a session is created.
        // In that case, save the student's profile immediately.
        if (data.session && data.user) {
            const { error: profileError } = await supabase
                .from("profiles")
                .upsert({
                    id: data.user.id,
                    full_name: fullName,
                    branch,
                    year
                });

            if (profileError) throw profileError;

            signupMessage.textContent =
                "Account created! Redirecting to your login page...";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } else {
            signupMessage.textContent =
                "Account created! Check your email to confirm your account. Then log in.";
        }

    } catch (error) {
        signupMessage.textContent = error.message;
    } finally {
        signupButton.disabled = false;
        signupButton.textContent = "Create account →";
    }
});
