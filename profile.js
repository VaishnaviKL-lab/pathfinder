
import { supabase } from "./supabase-config.js";

const loading = document.getElementById("profileLoading");
const details = document.getElementById("profileDetails");
const message = document.getElementById("profileMessage");

async function loadProfile() {
    try {
        // Get logged-in student
        const { data: authData, error: authError } =
            await supabase.auth.getUser();

        if (authError) throw authError;

        const user = authData.user;

        if (!user) {
            window.location.href = "login.html";
            return;
        }

        // Fetch student profile
        const { data: profile, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();

        if (error) throw error;

        if (!profile) {
            throw new Error("Profile not found. Please log in again.");
        }

        // Display student information
        document.getElementById("studentName").textContent =
            profile.full_name || "Not provided";

        document.getElementById("studentEmail").textContent =
            user.email || "Not available";

        document.getElementById("studentBranch").textContent =
            profile.branch || "Not provided";

        document.getElementById("studentYear").textContent =
            profile.year ? `Year ${profile.year}` : "Not provided";

        // Display interests
        const interestsContainer =
            document.getElementById("studentInterests");

        interestsContainer.replaceChildren();

        const interests = profile.interests || [];

        if (interests.length === 0) {
            interestsContainer.textContent =
                "No interests added yet.";
        } else {
            interests.forEach(interest => {
                const tag = document.createElement("span");
                tag.className = "interest-tag";
                tag.textContent = interest;
                interestsContainer.appendChild(tag);
            });
        }

        loading.style.display = "none";
        details.hidden = false;

    } catch (error) {
        loading.style.display = "none";
        message.textContent = error.message;
    }
}

loadProfile();
