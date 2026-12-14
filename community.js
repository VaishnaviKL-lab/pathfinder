
import { supabase } from "./supabase-config.js";

// HTML elements
const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postCategory = document.getElementById("postCategory");
const postContent = document.getElementById("postContent");
const postFeed = document.getElementById("postFeed");
const feedFilter = document.getElementById("feedFilter");

// Current student
let currentUser = null;
let allPosts = [];

// Check login
async function checkUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        window.location.href = "login.html";
        return false;
    }

    currentUser = data.user;
    return true;
}

// Load posts and likes
async function loadPosts() {
    postFeed.textContent = "Loading discussions...";

    const { data: posts, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        postFeed.textContent = "Unable to load posts: " + error.message;
        return;
    }

    const { data: likes, error: likesError } = await supabase
        .from("post_likes")
        .select("*");

    if (likesError) {
        postFeed.textContent = "Unable to load likes: " + likesError.message;
        return;
    }

    allPosts = posts.map(post => {
        const postLikes = likes.filter(
            like => like.post_id === post.id
        );

        return {
            ...post,
            likeCount: postLikes.length,
            likedByMe: postLikes.some(
                like => like.user_id === currentUser.id
            )
        };
    });

    displayPosts();
}

// Display posts
function displayPosts() {
    postFeed.replaceChildren();

    const selectedCategory = feedFilter.value;

    const filteredPosts = selectedCategory === "all"
        ? allPosts
        : allPosts.filter(
            post => post.category === selectedCategory
        );

    if (filteredPosts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No discussions yet. Start one!";
        postFeed.appendChild(emptyMessage);
        return;
    }

    filteredPosts.forEach(post => {
        const card = document.createElement("article");
        card.className = "post-card";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const category = document.createElement("span");
        category.className = "post-category";
        category.textContent = post.category;

        const content = document.createElement("p");
        content.textContent = post.content;

        const author = document.createElement("p");
        author.className = "post-author";
        author.textContent = post.user_id === currentUser.id
            ? "Posted by You"
            : "Posted by an Engineering Student";

        const date = document.createElement("small");
        date.textContent = new Date(
            post.created_at
        ).toLocaleString();

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        likeButton.type = "button";
        likeButton.textContent =
            `${post.likedByMe ? "♥" : "♡"} Like (${post.likeCount})`;

        likeButton.addEventListener("click", () => {
            toggleLike(post.id, post.likedByMe);
        });

        actions.appendChild(likeButton);

        // Only show delete option for your own posts
        if (post.user_id === currentUser.id) {
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deletePost(post.id);
            });

            actions.appendChild(deleteButton);
        }

        card.append(
            title,
            category,
            content,
            author,
            date,
            actions
        );

        postFeed.appendChild(card);
    });
}

// Create a post
postForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = postTitle.value.trim();
    const category = postCategory.value;
    const content = postContent.value.trim();

    if (!title || !category || !content) {
        alert("Please complete all fields.");
        return;
    }

    const submitButton = postForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Publishing...";

    const { error } = await supabase
        .from("posts")
        .insert({
            user_id: currentUser.id,
            title,
            category,
            content
        });

    submitButton.disabled = false;
    submitButton.textContent = "Publish post →";

    if (error) {
        alert("Could not publish post: " + error.message);
        return;
    }

    postForm.reset();
    await loadPosts();
});

// Like or unlike a post
async function toggleLike(postId, alreadyLiked) {
    let result;

    if (alreadyLiked) {
        result = await supabase
            .from("post_likes")
            .delete()
            .eq("post_id", postId)
            .eq("user_id", currentUser.id);
    } else {
        result = await supabase
            .from("post_likes")
            .insert({
                post_id: postId,
                user_id: currentUser.id
            });
    }

    if (result.error) {
        alert("Could not update like: " + result.error.message);
        return;
    }

    await loadPosts();
}

// Delete your own post
async function deletePost(postId) {
    if (!confirm("Are you sure you want to delete this post?")) {
        return;
    }

    const { error } = await supabase
        .from("posts")
        .delete()
        .eq("id", postId)
        .eq("user_id", currentUser.id);

    if (error) {
        alert("Could not delete post: " + error.message);
        return;
    }

    await loadPosts();
}

// Category filter
feedFilter.addEventListener("change", displayPosts);

// Start application
async function startCommunity() {
    const loggedIn = await checkUser();

    if (loggedIn) {
        await loadPosts();
    }
}

startCommunity();
