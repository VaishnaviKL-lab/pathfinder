import { supabase } from "./supabase-config.js";
const newsGrid = document.getElementById("newsGrid");
const searchInput = document.getElementById("newsSearch");
const filterButtons = document.querySelectorAll(".news-filter");
const newsCount = document.getElementById("newsCount");
const newsStatus = document.getElementById("newsStatus");
const noNews = document.getElementById("noNews");
const refreshButton = document.getElementById("refreshNews");

// Public CORS proxy used to retrieve RSS feeds.


const feeds = [
    {
        category: "technology",
        query: "artificial intelligence OR robotics OR engineering technology"
    },
    {
        category: "research",
        query: "engineering research OR university research India"
    },
    {
        category: "internship",
        query: "engineering student internship India"
    },
    {
        category: "competition",
        query: "engineering hackathon OR student innovation competition India"
    }
];

let allArticles = [];
let selectedCategory = "all";


// Create Google News RSS URL.
function makeFeedUrl(query) {

    const params = new URLSearchParams({
        q: `${query} when:7d`,
        hl: "en-IN",
        gl: "IN",
        ceid: "IN:en"
    });

    return `https://news.google.com/rss/search?${params}`;
}



async function fetchFeed(feed) {

    const feedUrl = makeFeedUrl(feed.query);

    const apiUrl =
        "https://api.rss2json.com/v1/api.json?rss_url=" +
        encodeURIComponent(feedUrl);

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error("RSS service request failed");
    }

    const data = await response.json();

    if (data.status !== "ok") {
        throw new Error("Unable to convert RSS feed");
    }

    return data.items.map(item => ({
        title: item.title || "",
        link: item.link || "",
        date: item.pubDate || "",
        source: item.author || "Google News",
        category: feed.category
    })).filter(article =>
        article.title &&
        /^https?:\/\//i.test(article.link)
    );
}


// Load all news feeds.
async function loadNews() {

    refreshButton.disabled = true;
    refreshButton.textContent = "Loading...";

    newsStatus.textContent = "Fetching the latest updates...";

    const results = await Promise.allSettled(
        feeds.map(feed => fetchFeed(feed))
    );

    allArticles = results
        .filter(result => result.status === "fulfilled")
        .flatMap(result => result.value);

    // Remove duplicate headlines.
    const seen = new Set();

    allArticles = allArticles.filter(article => {

        const key = article.title.toLowerCase();

        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;

    });

    // Sort newest articles first.
    allArticles.sort((a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime()
    );

    const failedFeeds = results.filter(
        result => result.status === "rejected"
    ).length;

    if (allArticles.length === 0) {

        newsStatus.textContent =
            "Unable to load updates. Please try refreshing.";

    } else if (failedFeeds > 0) {

        newsStatus.textContent =
            "Some feeds could not load. Showing available updates.";

    } else {

        newsStatus.textContent =
            `Latest updates fetched successfully. Last checked: ${new Date().toLocaleTimeString()}`;

    }

    refreshButton.disabled = false;
    refreshButton.textContent = "↻ Refresh";

    filterNews();
}


// Create an individual news card.

function createNewsCard(article) {

    const card = document.createElement("article");
    card.className = "news-card";

    const category = document.createElement("span");
    category.className = "news-category";
    category.textContent = article.category.toUpperCase();

    const heading = document.createElement("h3");
    heading.textContent = article.title;

    const source = document.createElement("p");
    source.className = "news-source";
    source.textContent = article.source;

    const date = document.createElement("p");
    date.className = "news-date";

    const publishedDate = new Date(article.date);

    date.textContent = Number.isNaN(publishedDate.getTime())
        ? "Date unavailable"
        : publishedDate.toLocaleDateString();

    const link = document.createElement("a");
    link.href = article.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Read article →";

    const saveButton = document.createElement("button");
    saveButton.className = "save-opportunity-btn";
    saveButton.textContent = "☆ Save opportunity";

    const feedback = document.createElement("p");
    feedback.className = "save-feedback";

    saveButton.addEventListener("click", async () => {

        saveButton.disabled = true;
        saveButton.textContent = "Saving...";

        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {

            feedback.textContent =
                "Please log in before saving opportunities.";

            saveButton.disabled = false;
            saveButton.textContent = "☆ Save opportunity";

            return;
        }

        const { error } = await supabase
            .from("saved_opportunities")
            .upsert({
                user_id: user.id,
                title: article.title,
                link: article.link,
                source: article.source,
                category: article.category,
                published_at: article.date
            }, {
                onConflict: "user_id,link",
                ignoreDuplicates: true
            });

        if (error) {

            console.error("Save error:", error);

            feedback.textContent =
                "Unable to save. Please try again.";

            saveButton.disabled = false;
            saveButton.textContent = "☆ Save opportunity";

            return;
        }

        feedback.textContent = "Saved to My Opportunities!";

        saveButton.textContent = "✓ Saved";

    });

    card.append(
        category,
        heading,
        source,
        date,
        link,
        saveButton,
        feedback
    );

    return card;
}



// Search and category filtering.
function filterNews() {

    const searchText = searchInput.value.toLowerCase();

    const filteredArticles = allArticles.filter(article => {

        const matchesCategory =
            selectedCategory === "all" ||
            article.category === selectedCategory;

        const matchesSearch =
            article.title.toLowerCase().includes(searchText) ||
            article.source.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    newsGrid.replaceChildren(
        ...filteredArticles.map(createNewsCard)
    );

    newsCount.textContent =
        `${filteredArticles.length} ${
            filteredArticles.length === 1 ? "article" : "articles"
        }`;

    noNews.style.display =
    allArticles.length > 0 && filteredArticles.length === 0
        ? "block"
        : "none";
}


// Search listener.
searchInput.addEventListener("input", filterNews);


// Category filter listeners.
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterNews();

    });

});


// Manual refresh.
refreshButton.addEventListener("click", loadNews);


// Automatic refresh every 15 minutes.
setInterval(() => {

    if (!document.hidden) {
        loadNews();
    }

}, 15 * 60 * 1000);


// Initial load.
loadNews();
