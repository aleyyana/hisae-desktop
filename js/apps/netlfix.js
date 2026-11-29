const titles = [

    {
        id: "after-midnight",
        title: "After Midnight",
        type: "Movie",
        year: "2026",
        rating: "16+",
        duration: "1h 52m",
        genre: "Drama",
        description:
            "Some nights are meant to be remembered. Some are better forgotten.",
        progress: 23,
        continueWatching: true,
        myList: true,
        recommended: false
    },

    {
        id: "velvet-nights",
        title: "Velvet Nights",
        type: "Series",
        year: "2025",
        rating: "16+",
        duration: "8 episodes",
        genre: "Drama",
        description:
            "A quiet city, sleepless nights and people who keep meeting at the wrong time.",
        progress: 58,
        continueWatching: true,
        myList: true,
        recommended: true
    },

    {
        id: "blue-hour",
        title: "Blue Hour",
        type: "Movie",
        year: "2024",
        rating: "13+",
        duration: "1h 38m",
        genre: "Romance",
        description:
            "Two strangers discover that some conversations are easier after midnight.",
        progress: 0,
        continueWatching: false,
        myList: true,
        recommended: true
    },

    {
        id: "neon-heart",
        title: "Neon Heart",
        type: "Series",
        year: "2026",
        rating: "16+",
        duration: "10 episodes",
        genre: "Romance",
        description:
            "A story about friendship, music and the kind of love nobody talks about.",
        progress: 0,
        continueWatching: false,
        myList: false,
        recommended: true
    },

    {
        id: "winter-letters",
        title: "Winter Letters",
        type: "Movie",
        year: "2023",
        rating: "13+",
        duration: "1h 45m",
        genre: "Drama",
        description:
            "Old letters, cold mornings and everything that was never said.",
        progress: 72,
        continueWatching: true,
        myList: false,
        recommended: true
    },

    {
        id: "somewhere-between",
        title: "Somewhere Between",
        type: "Series",
        year: "2025",
        rating: "16+",
        duration: "6 episodes",
        genre: "Mystery",
        description:
            "Everyone remembers the night differently.",
        progress: 0,
        continueWatching: false,
        myList: false,
        recommended: true
    }
];


let currentView = "home";
let currentTitle = null;


export function initNetflix() {

    setupNavigation();

    setupOverlays();

    renderNetflix();

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function setupNavigation() {

    const buttons =
        document.querySelectorAll(
            "[data-netflix-view]"
        );


    buttons.forEach(button => {

        button.addEventListener("click", () => {

            currentView =
                button.dataset.netflixView;

            buttons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderNetflix();

        });

    });

}


/* =========================================================
   RENDER
   ========================================================= */

function renderNetflix() {

    const home =
        document.getElementById("netflix-home");

    if (!home) return;


    if (currentView === "home") {

        renderHomePage();

        return;

    }


    if (currentView === "series") {

        renderSingleView(
            "Series",
            titles.filter(
                title => title.type === "Series"
            )
        );

        return;

    }


    if (currentView === "movies") {

        renderSingleView(
            "Movies",
            titles.filter(
                title => title.type === "Movie"
            )
        );

        return;

    }


    if (currentView === "my-list") {

        renderSingleView(
            "My List",
            titles.filter(
                title => title.myList
            )
        );

    }

}


function renderHomePage() {

    const home =
        document.getElementById("netflix-home");

    if (!home) return;


    home.innerHTML = `

        <section class="netflix-hero">

            <div class="netflix-hero-content">

                <span class="netflix-hero-label">
                    Hisae's #1 pick
                </span>

                <h1>
                    After Midnight
                </h1>

                <div class="netflix-hero-meta">
                    <span>2026</span>
                    <span>16+</span>
                    <span>1h 52m</span>
                    <span>Drama</span>
                </div>

                <p>
                    Some nights are meant to be remembered.
                    Some are better forgotten.
                </p>

                <div class="netflix-hero-actions">

                    <button
                        class="netflix-play-button"
                        id="netflix-hero-play"
                    >
                        ▶ Play
                    </button>

                    <button
                        class="netflix-info-button"
                        id="netflix-hero-info"
                    >
                        ⓘ More Info
                    </button>

                </div>

            </div>

        </section>


        <section class="netflix-row">

            <div class="netflix-row-header">
                <h2>Continue Watching</h2>
            </div>

            <div
                class="netflix-cards"
                id="netflix-continue"
            ></div>

        </section>


        <section class="netflix-row">

            <div class="netflix-row-header">
                <h2>My List</h2>
            </div>

            <div
                class="netflix-cards"
                id="netflix-list"
            ></div>

        </section>


        <section class="netflix-row">

            <div class="netflix-row-header">
                <h2>
                    Because you watched late night dramas
                </h2>
            </div>

            <div
                class="netflix-cards"
                id="netflix-recommended"
            ></div>

        </section>

    `;


    renderCards(
        document.getElementById("netflix-continue"),
        titles.filter(
            title => title.continueWatching
        )
    );


    renderCards(
        document.getElementById("netflix-list"),
        titles.filter(
            title => title.myList
        )
    );


    renderCards(
        document.getElementById("netflix-recommended"),
        titles.filter(
            title => title.recommended
        )
    );


    const afterMidnight =
        titles.find(
            title => title.id === "after-midnight"
        );


    document
        .getElementById("netflix-hero-play")
        ?.addEventListener(
            "click",
            () => playTitle(afterMidnight)
        );


    document
        .getElementById("netflix-hero-info")
        ?.addEventListener(
            "click",
            () => openDetails(afterMidnight)
        );

}


/* =========================================================
   CARDS
   ========================================================= */

function renderCards(container, items) {

    if (!container) return;


    container.innerHTML = "";


    items.forEach(title => {

        const card =
            createCard(title);

        container.appendChild(card);

    });

}


function createCard(title) {

    const card =
        document.createElement("button");

    card.type = "button";

    card.className =
        "netflix-card";


    card.innerHTML = `

        <div class="netflix-card-poster">

            <span class="netflix-card-title">
                ${escapeHTML(title.title)}
            </span>

            <span class="netflix-card-meta">
                ${escapeHTML(title.year)}
                ·
                ${escapeHTML(title.genre)}
            </span>

        </div>

        ${
            title.progress > 0
                ? `
                    <div class="netflix-card-progress">
                        <span style="width:${title.progress}%"></span>
                    </div>
                `
                : ""
        }

    `;


    card.addEventListener(
        "click",
        () => openDetails(title)
    );


    return card;

}


/* =========================================================
   SINGLE VIEW
   ========================================================= */

function renderSingleView(title, items) {

    const home =
        document.getElementById(
            "netflix-home"
        );

    if (!home) return;


    home.innerHTML = `

        <div class="netflix-simple-page">

            <div class="netflix-row">

                <div class="netflix-row-header">

                    <h2>
                        ${escapeHTML(title)}
                    </h2>

                </div>

                <div
                    class="netflix-cards"
                    id="netflix-single-results"
                >
                </div>

            </div>

        </div>

    `;


    const container =
        document.getElementById(
            "netflix-single-results"
        );


    renderCards(
        container,
        items
    );

}


/* =========================================================
   DETAILS
   ========================================================= */

function setupOverlays() {

    const detailsClose =
        document.getElementById(
            "netflix-details-close"
        );

    const detailsPlay =
        document.getElementById(
            "netflix-details-play"
        );

    const detailsList =
        document.getElementById(
            "netflix-details-list"
        );

    const playerBack =
        document.getElementById(
            "netflix-player-back"
        );


    detailsClose?.addEventListener(
        "click",
        closeDetails
    );


    detailsPlay?.addEventListener(
        "click",
        () => {

            if (!currentTitle) return;

            closeDetails();

            playTitle(currentTitle);

        }
    );


    detailsList?.addEventListener(
        "click",
        () => {

            if (!currentTitle) return;

            toggleMyList(currentTitle);

            updateDetailsListButton();

        }
    );


    playerBack?.addEventListener(
        "click",
        closePlayer
    );


    document.addEventListener(
        "keydown",
        event => {

            if (event.key !== "Escape") {
                return;
            }

            closeDetails();

            closePlayer();

        }
    );


    document
        .querySelectorAll(
            "[data-play]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const title =
                        titles.find(
                            item =>
                                item.id ===
                                button.dataset.play
                        );

                    if (title) {
                        playTitle(title);
                    }

                }
            );

        });


    document
        .querySelectorAll(
            "[data-info]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const title =
                        titles.find(
                            item =>
                                item.id ===
                                button.dataset.info
                        );

                    if (title) {
                        openDetails(title);
                    }

                }
            );

        });

}


function openDetails(title) {

    currentTitle =
        title;


    const overlay =
        document.getElementById(
            "netflix-details"
        );

    const image =
        document.getElementById(
            "netflix-details-image"
        );

    const type =
        document.getElementById(
            "netflix-details-type"
        );

    const titleElement =
        document.getElementById(
            "netflix-details-title"
        );

    const meta =
        document.getElementById(
            "netflix-details-meta"
        );

    const description =
        document.getElementById(
            "netflix-details-description"
        );


    if (!overlay) return;


    if (image) {

        image.style.background =
            `
                linear-gradient(
                    to top,
                    #160c11,
                    transparent
                ),
                linear-gradient(
                    135deg,
                    #57102A,
                    #B84B6A
                )
            `;

    }


    if (type) {
        type.textContent =
            title.type.toUpperCase();
    }


    if (titleElement) {
        titleElement.textContent =
            title.title;
    }


    if (meta) {

        meta.innerHTML = `
            <span>${escapeHTML(title.year)}</span>
            <span>${escapeHTML(title.rating)}</span>
            <span>${escapeHTML(title.duration)}</span>
            <span>${escapeHTML(title.genre)}</span>
        `;

    }


    if (description) {
        description.textContent =
            title.description;
    }


    updateDetailsListButton();

    overlay.classList.add("open");

}


function closeDetails() {

    const overlay =
        document.getElementById(
            "netflix-details"
        );

    overlay?.classList.remove(
        "open"
    );

}


/* =========================================================
   MY LIST
   ========================================================= */

function toggleMyList(title) {

    title.myList =
        !title.myList;

}


function updateDetailsListButton() {

    const button =
        document.getElementById(
            "netflix-details-list"
        );

    if (!button || !currentTitle) {
        return;
    }


    button.textContent =
        currentTitle.myList
            ? "✓ My List"
            : "+ My List";

}


/* =========================================================
   PLAYER
   ========================================================= */

function playTitle(title) {

    const player =
        document.getElementById(
            "netflix-player"
        );

    const titleElement =
        document.getElementById(
            "netflix-player-title"
        );


    if (!player) return;


    if (titleElement) {
        titleElement.textContent =
            title.title;
    }


    player.classList.add("open");

}


function closePlayer() {

    const player =
        document.getElementById(
            "netflix-player"
        );

    player?.classList.remove(
        "open"
    );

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