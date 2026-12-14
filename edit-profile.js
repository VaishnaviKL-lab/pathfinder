
import { supabase } from "./supabase-config.js";

const form = document.getElementById("editProfileForm");
const message = document.getElementById("editMessage");
const saveButton = document.getElementById("saveProfileButton");

async function loadProfile() {
    const { data: { user }, error: userError } =
        await supabase.auth.getUser();

    if (userError || !user) {
        window.location.href = "login.html";
        return;
    }

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("full_name, branch, year, interests")
        .eq("id", user.id)
        .maybeSingle();

    if (error) {
        message.textContent = "Could not load your profile. Please try again.";
        return;
    }

    if (!profile) {
        message.textContent = "No profile details found yet.";
        return;
    }

    document.getElementById("fullName").value =
        profile.full_name || "";

    document.getElementById("branch").value =
        profile.branch || "";

    document.getElementById("year").value =
        profile.year ? String(profile.year) : "";

    const interests = profile.interests || [];

    document.querySelectorAll('input[name="interest"]').forEach(box => {
        box.checked = interests.includes(box.value);
    });
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";
    message.textContent = "";

    const { data: { user }, error: userError } =
        await supabase.auth.getUser();

    if (userError || !user) {
        window.location.href = "login.html";
        return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const branch = document.getElementById("branch").value;
    const year = Number(document.getElementById("year").value);

    const interests = Array.from(
        document.querySelectorAll('input[name="interest"]:checked')
    ).map(box => box.value);

    const { error } = await supabase
        .from("profiles")
        .upsert({
            id: user.id,
            full_name: fullName,
            branch: branch,
            year: year,
            interests: interests
        });

    if (error) {
        message.textContent = "Unable to save changes: " + error.message;
        saveButton.disabled = false;
        saveButton.textContent = "Save changes →";
        return;
    }

    const { error: metadataError } = await supabase.auth.updateUser({
        data: {
            full_name: fullName,
            branch: branch,
            year: year
        }
    });

    if (metadataError) {
        message.textContent =
            "Profile saved, but the account greeting may not have updated.";
        saveButton.disabled = false;
        saveButton.textContent = "Save changes →";
        return;
    }

    message.textContent = "Profile updated successfully!";

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 1000);
});

loadProfile();
