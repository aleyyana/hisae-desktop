const pages = {

    "hisae.local": {
        title: "Start Page",
        type: "start"
    },

    "hisae.local/about": {
        title: "About Hisae",
        type: "site",
        logo: "hisae.",
        heading: "About",
        text: "A little corner of the internet belonging to Hisae.",
        cardTitle: "welcome ♡",
        cardText: "This website is still a work in progress."
    },

    "hisae.local/blog": {
        title: "Journal",
        type: "site",
        logo: "journal.",
        heading: "late night thoughts",
        text: "Some things are easier to write down than to say out loud.",
        cardTitle: "23.11.2026",
        cardText: "I stayed up way too late again. I should probably sleep more."
    },

    "hisae.local/music": {
        title: "Music",
        type: "site",
        logo: "playlist.",
        heading: "currently listening",
        text: "A collection of songs Hisae keeps coming back to.",
        cardTitle: "♡ tonight",
        cardText: "The kind of playlist you put on when you don't want to think."
    },

    "youtube.com": {
        title: "YouTube",
        type: "site",
        logo: "YouTube",
        heading: "YouTube",
        text: "This is a fictional YouTube page inside Hisae's computer.",
        cardTitle: "recommended",
        cardText: "New videos, music, random clips and things she probably shouldn't be watching at 3 AM."
    },

    "google.com": {
        title: "Google",
        type: "site",
        logo: "Google",
        heading: "Google",
        text: "Search the web.",
        cardTitle: "recent searches",
        cardText: "how to sleep better · cherry hair dye · best ramen near me"
    }

};


let tabs = [
    {
        id: 1,
        url: "hisae.local"
    }
];

let activeTabId = 1;

let historyStack = [];
let historyIndex = -1;


export function initSafari() {

    setupNavigation();

    setupAddressBar();

    setupNewTab();

    renderTabs();

    navigate("hisae.local", false);

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function setupNavigation() {

    const back =
        document.getElementById("safari-back");

    const forward =
        document.getElementById("safari-forward");

    const refresh =
        document.getElementById("safari-refresh");


    back?.addEventListener("click", () => {

        if (historyIndex <= 0) return;

        historyIndex--;

        const url =
            historyStack[historyIndex];

        updateCurrentTab(url);

        renderPage(url);

        updateNavigationButtons();

    });


    forward?.addEventListener("click", () => {

        if (historyIndex >= historyStack.length - 1) {
            return;
        }

        historyIndex++;

        const url =
            historyStack[historyIndex];

        updateCurrentTab(url);

        renderPage(url);

        updateNavigationButtons();

    });


    refresh?.addEventListener("click", () => {

        const tab =
            getActiveTab();

        if (!tab) return;

        renderPage(tab.url);

    });

}


/* =========================================================
   ADDRESS BAR
   ========================================================= */

function setupAddressBar() {

    const address =
        document.getElementById("safari-address");

    if (!address) return;


    address.addEventListener("keydown", event => {

        if (event.key !== "Enter") return;

        const url =
            normalizeURL(address.value);

        navigate(url, true);

        address.blur();

    });


    address.addEventListener("focus", () => {

        address.select();

    });

}


/* =========================================================
   NEW TAB
   ========================================================= */

function setupNewTab() {

    const button =
        document.getElementById("safari-new-tab");

    if (!button) return;


    button.addEventListener("click", () => {

        const newTab = {
            id: Date.now(),
            url: "hisae.local"
        };

        tabs.push(newTab);

        activeTabId =
            newTab.id;

        renderTabs();

        navigate("hisae.local", false);

    });

}


/* =========================================================
   NAVIGATE
   ========================================================= */

function navigate(url, addToHistory = true) {

    url =
        normalizeURL(url);


    updateCurrentTab(url);

    renderPage(url);


    if (addToHistory) {

        historyStack =
            historyStack.slice(0, historyIndex + 1);

        historyStack.push(url);

        historyIndex =
            historyStack.length - 1;

    }


    updateNavigationButtons();

}


/* =========================================================
   URL
   ========================================================= */

function normalizeURL(url) {

    url =
        url.trim()
            .replace(/^https?:\/\//, "")
            .replace(/\/$/, "");

    return url || "hisae.local";

}


/* =========================================================
   TABS
   ========================================================= */

function getActiveTab() {

    return tabs.find(
        tab => tab.id === activeTabId
    );

}


function updateCurrentTab(url) {

    const tab =
        getActiveTab();

    if (!tab) return;

    tab.url = url;

    renderTabs();

}


function renderTabs() {

    const container =
        document.querySelector(".safari-tabs");

    const newTabButton =
        document.getElementById("safari-new-tab");

    if (!container) return;


    container
        .querySelectorAll(".safari-tab")
        .forEach(tab => tab.remove());


    tabs.forEach(tab => {

        const page =
            pages[tab.url];

        const title =
            page?.title || tab.url;


        const element =
            document.createElement("div");

        element.className =
            "safari-tab";


        if (tab.id === activeTabId) {
            element.classList.add("active");
        }


        element.innerHTML = `

            <span class="safari-tab-icon">
                🌐
            </span>

            <span class="safari-tab-title">
                ${escapeHTML(title)}
            </span>

            <button
                class="safari-tab-close"
                aria-label="Close tab"
            >
                ×
            </button>

        `;


        element.addEventListener("click", event => {

            if (
                event.target.closest(
                    ".safari-tab-close"
                )
            ) {
                return;
            }

            activeTabId =
                tab.id;

            renderTabs();

            renderPage(tab.url);

        });


        const closeButton =
            element.querySelector(
                ".safari-tab-close"
            );


        closeButton?.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                closeTab(tab.id);

            }
        );


        container.insertBefore(
            element,
            newTabButton
        );

    });

}


function closeTab(id) {

    if (tabs.length === 1) {

        tabs[0].url =
            "hisae.local";

        activeTabId =
            tabs[0].id;

        navigate(
            "hisae.local",
            false
        );

        renderTabs();

        return;

    }


    const index =
        tabs.findIndex(
            tab => tab.id === id
        );


    tabs =
        tabs.filter(
            tab => tab.id !== id
        );


    if (id === activeTabId) {

        const newIndex =
            Math.max(0, index - 1);

        activeTabId =
            tabs[newIndex].id;

    }


    renderTabs();

    const tab =
        getActiveTab();

    if (tab) {
        renderPage(tab.url);
    }

}


/* =========================================================
   PAGE RENDERING
   ========================================================= */

function renderPage(url) {

    const pageContainer =
        document.getElementById("safari-page");

    const address =
        document.getElementById("safari-address");

    if (!pageContainer) return;


    if (address) {
        address.value = url;
    }


    const page =
        pages[url];


    if (!page) {

        renderError(
            pageContainer,
            url
        );

        return;

    }


    if (page.type === "start") {

        renderStartPage(pageContainer);

        return;

    }


    renderWebsite(
        pageContainer,
        page
    );

}


/* =========================================================
   START PAGE
   ========================================================= */

function renderStartPage(container) {

    container.innerHTML = `

        <div class="safari-start">

            <div class="safari-start-logo">
                Hisae.
            </div>

            <div class="safari-start-subtitle">
                welcome back ♡
            </div>


            <form
                class="safari-search"
                id="safari-search-form"
            >

                <span class="safari-search-icon">
                    ⌕
                </span>

                <input
                    type="text"
                    id="safari-search-input"
                    placeholder="Search or enter a website"
                    autocomplete="off"
                >

            </form>


            <div class="safari-section-title">
                Favorites
            </div>


            <div class="safari-favorites">

                <button
                    class="safari-favorite"
                    data-url="hisae.local/about"
                >
                    <span class="safari-favorite-icon">
                        ♡
                    </span>

                    <span class="safari-favorite-name">
                        About
                    </span>
                </button>


                <button
                    class="safari-favorite"
                    data-url="hisae.local/blog"
                >
                    <span class="safari-favorite-icon">
                        ✦
                    </span>

                    <span class="safari-favorite-name">
                        Journal
                    </span>
                </button>


                <button
                    class="safari-favorite"
                    data-url="hisae.local/music"
                >
                    <span class="safari-favorite-icon">
                        ♫
                    </span>

                    <span class="safari-favorite-name">
                        Music
                    </span>
                </button>


                <button
                    class="safari-favorite"
                    data-url="youtube.com"
                >
                    <span class="safari-favorite-icon">
                        ▶
                    </span>

                    <span class="safari-favorite-name">
                        YouTube
                    </span>
                </button>

            </div>


            <div class="safari-section-title">
                Recently visited
            </div>

            <div class="safari-favorites">

                <button
                    class="safari-favorite"
                    data-url="google.com"
                >
                    <span class="safari-favorite-icon">
                        G
                    </span>

                    <span class="safari-favorite-name">
                        Google
                    </span>
                </button>

            </div>

        </div>

    `;


    const searchForm =
        document.getElementById(
            "safari-search-form"
        );


    const searchInput =
        document.getElementById(
            "safari-search-input"
        );


    searchForm?.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const value =
                searchInput.value.trim();

            if (!value) return;

            navigate(
                normalizeURL(value),
                true
            );

        }
    );


    container
        .querySelectorAll(
            ".safari-favorite"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    navigate(
                        button.dataset.url,
                        true
                    );

                }
            );

        });

}


/* =========================================================
   WEBSITE
   ========================================================= */

function renderWebsite(container, page) {

    container.innerHTML = `

        <div class="safari-site">

            <header class="safari-site-header">

                <div class="safari-site-logo">
                    ${escapeHTML(page.logo)}
                </div>

                <nav class="safari-site-nav">

                    <button data-url="hisae.local">
                        home
                    </button>

                    <button data-url="hisae.local/about">
                        about
                    </button>

                    <button data-url="hisae.local/blog">
                        journal
                    </button>

                    <button data-url="hisae.local/music">
                        music
                    </button>

                </nav>

            </header>


            <div class="safari-site-content">

                <h1>
                    ${escapeHTML(page.heading)}
                </h1>

                <p>
                    ${escapeHTML(page.text)}
                </p>


                <div class="safari-site-card">

                    <h3>
                        ${escapeHTML(page.cardTitle)}
                    </h3>

                    <p>
                        ${escapeHTML(page.cardText)}
                    </p>

                </div>

            </div>

        </div>

    `;


    container
        .querySelectorAll(
            "[data-url]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    navigate(
                        button.dataset.url,
                        true
                    );

                }
            );

        });

}


/* =========================================================
   ERROR
   ========================================================= */

function renderError(container, url) {

    container.innerHTML = `

        <div class="safari-error">

            <div class="safari-error-icon">
                ♡
            </div>

            <h2>
                Hmm...
            </h2>

            <p>
                Safari couldn't find
                <strong>${escapeHTML(url)}</strong>.
            </p>

        </div>

    `;

}


/* =========================================================
   NAVIGATION BUTTONS
   ========================================================= */

function updateNavigationButtons() {

    const back =
        document.getElementById("safari-back");

    const forward =
        document.getElementById("safari-forward");


    if (back) {
        back.disabled =
            historyIndex <= 0;
    }


    if (forward) {
        forward.disabled =
            historyIndex >= historyStack.length - 1;
    }

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;

}