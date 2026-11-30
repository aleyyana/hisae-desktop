const songs = [
    {
        id: "bills",
        title: "Bills",
        artist: "ENHYPEN",
        album: "ROMANCE : UNTOLD",
        duration: 218,
        color: "cranberry"
    },
    {
        id: "hypnotized",
        title: "Hypnotized",
        artist: "The Boyz",
        album: "Chase",
        duration: 197,
        color: "dark"
    },
    {
        id: "mine",
        title: "Mine",
        artist: "Faouzia",
        album: "CITRINE",
        duration: 194,
        color: "rose"
    },
    {
        id: "favorite",
        title: "favorite",
        artist: "Isabel LaRosa",
        album: "HEAVY LOVE",
        duration: 174,
        color: "berry"
    },
    {
        id: "still-monster",
        title: "Still Monster",
        artist: "ENHYPEN",
        album: "ORANGE BLOOD",
        duration: 202,
        color: "night"
    },
    {
        id: "watch-it",
        title: "Watch It",
        artist: "The Boyz",
        album: "PHANTASY",
        duration: 191,
        color: "wine"
    },
    {
        id: "bad",
        title: "Bad",
        artist: "Wave to Earth",
        album: "0.1 flaws and all.",
        duration: 203,
        color: "dust"
    },
    {
        id: "late-night",
        title: "Late Night",
        artist: "Hisae's Playlist",
        album: "3:17 AM thoughts ♡",
        duration: 187,
        color: "pink"
    }
];

const playlists = {
    "late-night": {
        title: "3:17 AM thoughts ♡",
        description: "for nights when sleep isn't really an option.",
        songs: ["late-night", "mine", "favorite", "still-monster"]
    },

    "red": {
        title: "red lipstick & bad decisions",
        description: "getting ready while pretending everything is fine.",
        songs: ["bills", "watch-it", "bad", "favorite"]
    },

    "do-not-disturb": {
        title: "do not disturb",
        description: "headphones on. world off.",
        songs: ["still-monster", "hypnotized", "mine"]
    },

    "comfort": {
        title: "songs that hurt a little",
        description: "you know exactly what kind of playlist this is.",
        songs: ["mine", "bad", "favorite", "late-night"]
    }
};

let currentSong = null;
let currentSongIndex = 0;
let isPlaying = false;
let currentTime = 0;
let progressTimer = null;

let currentQueue = [...songs];

// =========================================================
// DESKTOP MUSIC WIDGET
// =========================================================

function updateMusicWidget() {

    const cover = document.getElementById("widget-music-cover");
    const title = document.getElementById("widget-music-title");
    const artist = document.getElementById("widget-music-artist");
    const progress = document.getElementById("widget-music-progress");
    const playButton = document.getElementById("widget-music-play");

    if (!currentSong) return;

    if (title) {
        title.textContent = currentSong.title;
    }

    if (artist) {
        artist.textContent = currentSong.artist;
    }

    if (cover) {
        cover.className =
            `music-widget-cover music-cover-${currentSong.color}`;
    }

    if (progress) {
        const percentage =
            (currentTime / currentSong.duration) * 100;

        progress.style.width = `${percentage}%`;
    }

    if (playButton) {
        playButton.textContent =
            isPlaying ? "Ⅱ" : "▶";
    }
}

let currentView = "listen-now";

export function initAppleMusic() {

    setupNavigation();
    setupPlaylists();
    setupPlayer();
    setupSearch();

    renderMusic();

    if (songs.length > 0) {
        setCurrentSong(songs[0], false);
    }
}


/* =========================================================
   NAVIGATION
   ========================================================= */

function setupNavigation() {

    const buttons =
        document.querySelectorAll("[data-music-view]");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            currentView = button.dataset.musicView;

            buttons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderMusic();
        });
    });
}


/* =========================================================
   PLAYLISTS
   ========================================================= */

function setupPlaylists() {

    const buttons =
        document.querySelectorAll(".music-playlist-item");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const playlistId = button.dataset.playlist;
            const playlist = playlists[playlistId];

            if (!playlist) return;

            currentView = null;

            document
                .querySelectorAll(".music-nav-item")
                .forEach(item => item.classList.remove("active"));

            renderPlaylist(playlist);
        });
    });
}


/* =========================================================
   RENDER MAIN
   ========================================================= */

function renderMusic() {

    const content =
        document.getElementById("music-content");

    const title =
        document.getElementById("music-page-title");

    const subtitle =
        document.getElementById("music-page-subtitle");

    if (!content) return;

    if (currentView === "listen-now") {

        title.textContent = "Listen Now";
        subtitle.textContent = "Good evening, Hisae.";

        renderListenNow(content);
        return;
    }

    if (currentView === "browse") {

        title.textContent = "Browse";
        subtitle.textContent = "Find something new.";

        renderBrowse(content);
        return;
    }

    if (currentView === "radio") {

        title.textContent = "Radio";
        subtitle.textContent = "Music without thinking.";

        renderRadio(content);
        return;
    }

    if (currentView === "recently-added") {

        title.textContent = "Recently Added";
        subtitle.textContent = "Your newest music.";

        renderSongList(content, songs);
        return;
    }

    if (currentView === "artists") {

        title.textContent = "Artists";
        subtitle.textContent = "Your favorite voices.";

        renderArtists(content);
        return;
    }

    if (currentView === "albums") {

        title.textContent = "Albums";
        subtitle.textContent = "Your library.";

        renderAlbums(content);
        return;
    }

    if (currentView === "songs") {

        title.textContent = "Songs";
        subtitle.textContent = `${songs.length} songs`;

        renderSongList(content, songs);
    }
}


/* =========================================================
   LISTEN NOW
   ========================================================= */

function renderListenNow(content) {

    content.innerHTML = `

        <section class="music-section">

            <div class="music-feature">

                <div class="music-feature-content">

                    <span class="music-feature-label">
                        Hisae's station
                    </span>

                    <h1>3:17 AM thoughts ♡</h1>

                    <p>
                        songs for late nights,
                        red lights and thoughts
                        you probably shouldn't be having.
                    </p>

                    <button
                        class="music-feature-button"
                        id="music-feature-play"
                    >
                        ▶ Play
                    </button>

                </div>

            </div>

        </section>

        <section class="music-section">

            <h3 class="music-section-title">
                Recently Played
            </h3>

            <div
                class="music-song-grid"
                id="music-recent-grid"
            ></div>

        </section>

        <section class="music-section">

            <h3 class="music-section-title">
                Made For Hisae
            </h3>

            <div
                class="music-list"
                id="music-made-list"
            ></div>

        </section>
    `;

    const recent =
        document.getElementById("music-recent-grid");

    renderCards(
        recent,
        songs.slice(0, 6)
    );

    const made =
        document.getElementById("music-made-list");

    renderList(
        made,
        songs.slice(2, 6)
    );

    document
        .getElementById("music-feature-play")
        ?.addEventListener("click", () => {

            const playlist =
                playlists["late-night"];

            const playlistSongs =
                playlist.songs
                    .map(id => songs.find(song => song.id === id))
                    .filter(Boolean);

            if (playlistSongs.length === 0) return;

            currentQueue = playlistSongs;
            currentSongIndex = 0;

            setCurrentSong(
                playlistSongs[0],
                true
            );
        });
}


/* =========================================================
   BROWSE
   ========================================================= */

function renderBrowse(content) {

    content.innerHTML = `

        <section class="music-section">

            <div class="music-feature">

                <div class="music-feature-content">

                    <span class="music-feature-label">
                        For you
                    </span>

                    <h1>Late Night Cherry</h1>

                    <p>
                        Moody pop, soft vocals
                        and songs for pretending
                        you're in a movie.
                    </p>

                </div>

            </div>

        </section>

        <section class="music-section">

            <h3 class="music-section-title">
                You might like
            </h3>

            <div
                class="music-song-grid"
                id="music-browse-grid"
            ></div>

        </section>
    `;

    renderCards(
        document.getElementById("music-browse-grid"),
        songs
    );
}


/* =========================================================
   RADIO
   ========================================================= */

function renderRadio(content) {

    content.innerHTML = `

        <section class="music-section">

            <div class="music-feature">

                <div class="music-feature-content">

                    <span class="music-feature-label">
                        RADIO
                    </span>

                    <h1>Hisae Radio</h1>

                    <p>
                        A continuous mix based
                        on everything you keep
                        listening to at 2 AM.
                    </p>

                    <button
                        class="music-feature-button"
                        id="music-radio-play"
                    >
                        ▶ Play Radio
                    </button>

                </div>

            </div>

        </section>

        <section class="music-section">

            <h3 class="music-section-title">
                Recently on Hisae Radio
            </h3>

            <div
                class="music-list"
                id="music-radio-list"
            ></div>

        </section>
    `;

    renderList(
        document.getElementById("music-radio-list"),
        songs
    );

    document
        .getElementById("music-radio-play")
        ?.addEventListener("click", () => {

            currentQueue = [...songs];
            currentSongIndex = 0;

            setCurrentSong(
                currentQueue[0],
                true
            );
        });
}


/* =========================================================
   PLAYLIST PAGE
   ========================================================= */

function renderPlaylist(playlist) {

    const title =
        document.getElementById("music-page-title");

    const subtitle =
        document.getElementById("music-page-subtitle");

    const content =
        document.getElementById("music-content");

    title.textContent = playlist.title;
    subtitle.textContent = playlist.description;

    const playlistSongs =
        playlist.songs
            .map(id => songs.find(song => song.id === id))
            .filter(Boolean);

    content.innerHTML = `
        <section class="music-section">

            <div
                class="music-feature"
                id="music-playlist-feature"
            >

                <div class="music-feature-content">

                    <span class="music-feature-label">
                        PLAYLIST
                    </span>

                    <h1>
                        ${escapeHTML(playlist.title)}
                    </h1>

                    <p>
                        ${escapeHTML(playlist.description)}
                    </p>

                    <button
                        class="music-feature-button"
                        id="music-playlist-play"
                    >
                        ▶ Play
                    </button>

                </div>

            </div>

        </section>

        <section class="music-section">

            <div
                class="music-list"
                id="music-playlist-list"
            ></div>

        </section>
    `;

    renderList(
        document.getElementById("music-playlist-list"),
        playlistSongs
    );

    document
        .getElementById("music-playlist-play")
        ?.addEventListener("click", () => {

            currentQueue = playlistSongs;
            currentSongIndex = 0;

            setCurrentSong(
                playlistSongs[0],
                true
            );
        });
}


/* =========================================================
   CARDS
   ========================================================= */

function renderCards(container, list) {

    if (!container) return;

    container.innerHTML = "";

    list.forEach(song => {

        const button =
            document.createElement("button");

        button.type = "button";
        button.className = "music-song-card";

        button.innerHTML = `
            <div
                class="music-song-cover music-cover-${song.color}"
            >
                <span class="music-song-cover-text">
                    ${escapeHTML(song.album)}
                </span>
            </div>

            <div class="music-song-info">

                <span class="music-song-title">
                    ${escapeHTML(song.title)}
                </span>

                <span class="music-song-artist">
                    ${escapeHTML(song.artist)}
                </span>

            </div>
        `;

        button.addEventListener("click", () => {

            currentQueue = [...list];

            currentSongIndex =
                currentQueue.findIndex(
                    item => item.id === song.id
                );

            setCurrentSong(song, true);
        });

        container.appendChild(button);
    });
}


/* =========================================================
   LIST
   ========================================================= */

function renderList(container, list) {

    if (!container) return;

    container.innerHTML = "";

    list.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.className = "music-list-item";

        item.innerHTML = `
            <span class="music-list-number">
                ${index + 1}
            </span>

            <div class="music-list-info">

                <span class="music-list-title">
                    ${escapeHTML(song.title)}
                </span>

                <span class="music-list-artist">
                    ${escapeHTML(song.artist)}
                </span>

            </div>

            <span class="music-list-album">
                ${escapeHTML(song.album)}
            </span>

            <span class="music-list-duration">
                ${formatTime(song.duration)}
            </span>
        `;

        item.addEventListener("click", () => {

            currentQueue = [...list];
            currentSongIndex = index;

            setCurrentSong(
                song,
                true
            );
        });

        container.appendChild(item);
    });
}


/* =========================================================
   ARTISTS
   ========================================================= */

function renderArtists(content) {

    const artists = [
        "ENHYPEN",
        "The Boyz",
        "Faouzia",
        "Isabel LaRosa",
        "Wave to Earth"
    ];

    content.innerHTML = `
        <section class="music-section">

            <div class="music-song-grid">

                ${artists.map(artist => `
                    <div class="music-song-card">

                        <div class="music-song-cover">

                            <span class="music-song-cover-text">
                                ${escapeHTML(artist)}
                            </span>

                        </div>

                        <div class="music-song-info">

                            <span class="music-song-title">
                                ${escapeHTML(artist)}
                            </span>

                            <span class="music-song-artist">
                                Artist
                            </span>

                        </div>

                    </div>
                `).join("")}

            </div>

        </section>
    `;
}


/* =========================================================
   ALBUMS
   ========================================================= */

function renderAlbums(content) {

    const albums = [];

    songs.forEach(song => {

        if (!albums.some(
            album => album.name === song.album
        )) {
            albums.push({
                name: song.album,
                artist: song.artist
            });
        }
    });

    content.innerHTML = `
        <section class="music-section">

            <div class="music-song-grid">

                ${albums.map(album => `

                    <div class="music-song-card">

                        <div class="music-song-cover">

                            <span class="music-song-cover-text">
                                ${escapeHTML(album.name)}
                            </span>

                        </div>

                        <div class="music-song-info">

                            <span class="music-song-title">
                                ${escapeHTML(album.name)}
                            </span>

                            <span class="music-song-artist">
                                ${escapeHTML(album.artist)}
                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

        </section>
    `;
}


/* =========================================================
   SONG LIST
   ========================================================= */

function renderSongList(content, list) {

    content.innerHTML = `
        <section class="music-section">

            <div
                class="music-list"
                id="music-library-list"
            ></div>

        </section>
    `;

    renderList(
        document.getElementById("music-library-list"),
        list
    );
}


/* =========================================================
   PLAYER
   ========================================================= */

function setupPlayer() {

    document
        .getElementById("music-play")
        ?.addEventListener("click", togglePlay);

    document
        .getElementById("music-large-play")
        ?.addEventListener("click", togglePlay);

    document
        .getElementById("music-next")
        ?.addEventListener("click", nextSong);

    document
        .getElementById("music-large-next")
        ?.addEventListener("click", nextSong);

    document
        .getElementById("music-previous")
        ?.addEventListener("click", previousSong);

    document
        .getElementById("music-large-previous")
        ?.addEventListener("click", previousSong);

    document
        .getElementById("music-current-cover")
        ?.addEventListener("click", openNowPlaying);

    document
        .getElementById("music-now-playing-close")
        ?.addEventListener("click", closeNowPlaying);

    // Desktop Music Widget

    document
        .getElementById("widget-music-play")
        ?.addEventListener("click", togglePlay);

    document
        .getElementById("widget-music-next")
        ?.addEventListener("click", nextSong);

    document
        .getElementById("widget-music-previous")
        ?.addEventListener("click", previousSong);
}


function setCurrentSong(song, autoplay = false) {

    if (!song) return;

    currentSong = song;
    currentTime = 0;

    updatePlayer();
    updateMusicWidget();

    if (autoplay) {
        startPlaying();
    }
}


function updatePlayer() {

    if (!currentSong) return;

    const title =
        document.getElementById("music-current-title");

    const artist =
        document.getElementById("music-current-artist");

    const cover =
        document.getElementById("music-current-cover");

    const largeCover =
        document.getElementById("music-large-cover");

    const largeTitle =
        document.getElementById("music-large-title");

    const largeArtist =
        document.getElementById("music-large-artist");

    const largeAlbum =
        document.getElementById("music-large-album");

    if (title) {
        title.textContent = currentSong.title;
    }

    if (artist) {
        artist.textContent = currentSong.artist;
    }

    if (largeTitle) {
        largeTitle.textContent = currentSong.title;
    }

    if (largeArtist) {
        largeArtist.textContent = currentSong.artist;
    }

    if (largeAlbum) {
        largeAlbum.textContent = currentSong.album;
    }

    if (cover) {
        cover.className =
            `music-current-cover music-cover-${currentSong.color}`;
    }

    if (largeCover) {
        largeCover.className =
            `music-large-cover music-cover-${currentSong.color}`;
    }

    updateProgress();
}


function togglePlay() {

    if (!currentSong) return;

    if (isPlaying) {
        pausePlaying();
    } else {
        startPlaying();
    }
}


function startPlaying() {

    if (!currentSong) return;

    isPlaying = true;

    clearInterval(progressTimer);

    progressTimer = setInterval(() => {

        currentTime++;

        if (currentTime >= currentSong.duration) {

            currentTime = 0;
            nextSong();

            return;
        }

        updateProgress();

    }, 1000);

    updatePlayButtons();

    updateMusicWidget();
}


function pausePlaying() {

    isPlaying = false;

    clearInterval(progressTimer);

    progressTimer = null;

    updatePlayButtons();
    updateMusicWidget();
}


function nextSong() {

    if (!currentQueue.length) return;

    currentSongIndex++;

    if (currentSongIndex >= currentQueue.length) {
        currentSongIndex = 0;
    }

    setCurrentSong(
        currentQueue[currentSongIndex],
        true
    );
}


function previousSong() {

    if (!currentQueue.length) return;

    if (currentTime > 5) {

        currentTime = 0;
        updateProgress();
        return;
    }

    currentSongIndex--;

    if (currentSongIndex < 0) {
        currentSongIndex =
            currentQueue.length - 1;
    }

    setCurrentSong(
        currentQueue[currentSongIndex],
        true
    );
}


function updatePlayButtons() {

    const playButton =
        document.getElementById("music-play");

    const largePlayButton =
        document.getElementById("music-large-play");

    const icon =
        isPlaying ? "Ⅱ" : "▶";

    if (playButton) {
        playButton.textContent = icon;
    }

    if (largePlayButton) {
        largePlayButton.textContent = icon;
    }
}


function updateProgress() {

    if (!currentSong) return;

    const percentage =
        (currentTime / currentSong.duration) * 100;

    const fill =
        document.getElementById("music-progress-fill");

    const largeFill =
        document.getElementById("music-large-progress-fill");

    const current =
        document.getElementById("music-current-time");

    const duration =
        document.getElementById("music-duration");

    const largeCurrent =
        document.getElementById("music-large-current");

    const largeDuration =
        document.getElementById("music-large-duration");

    if (fill) {
        fill.style.width = `${percentage}%`;
    }

    if (largeFill) {
        largeFill.style.width = `${percentage}%`;
    }

    if (current) {
        current.textContent =
            formatTime(currentTime);
    }

    if (duration) {
        duration.textContent =
            formatTime(currentSong.duration);
    }

    if (largeCurrent) {
        largeCurrent.textContent =
            formatTime(currentTime);
    }

    if (largeDuration) {
        largeDuration.textContent =
            formatTime(currentSong.duration);
    }

    updateMusicWidget();
}


/* =========================================================
   NOW PLAYING
   ========================================================= */

function openNowPlaying() {

    const overlay =
        document.getElementById("music-now-playing");

    overlay?.classList.add("open");
}


function closeNowPlaying() {

    const overlay =
        document.getElementById("music-now-playing");

    overlay?.classList.remove("open");
}


/* =========================================================
   SEARCH
   ========================================================= */

function setupSearch() {

    const input =
        document.getElementById("music-search");

    if (!input) return;

    input.addEventListener("input", () => {

        const query =
            input.value.trim().toLowerCase();

        if (!query) {

            renderMusic();
            return;
        }

        const content =
            document.getElementById("music-content");

        const title =
            document.getElementById("music-page-title");

        const subtitle =
            document.getElementById("music-page-subtitle");

        if (!content) return;

        const results =
            songs.filter(song =>
                song.title.toLowerCase().includes(query) ||
                song.artist.toLowerCase().includes(query) ||
                song.album.toLowerCase().includes(query)
            );

        title.textContent = "Search";
        subtitle.textContent =
            `${results.length} result${results.length === 1 ? "" : "s"}`;

        if (results.length === 0) {

            content.innerHTML = `
                <div class="music-empty">
                    No results found for
                    "<strong>${escapeHTML(query)}</strong>".
                </div>
            `;

            return;
        }

        content.innerHTML = `
            <section class="music-section music-search-results">

                <h3 class="music-section-title">
                    Songs
                </h3>

                <div
                    class="music-list"
                    id="music-search-list"
                ></div>

            </section>
        `;

        renderList(
            document.getElementById("music-search-list"),
            results
        );
    });
}


/* =========================================================
   HELPERS
   ========================================================= */

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;
}


function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}