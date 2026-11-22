/* =========================================
   FINDER DATA
========================================= */

const finderData = {

    home: {

        name: "Hisae",

        parent: null,

        items: [

            {
                name: "Desktop",
                type: "folder",
                icon: "🖥",
                path: "desktop"
            },

            {
                name: "Documents",
                type: "folder",
                icon: "📄",
                path: "documents"
            },

            {
                name: "Downloads",
                type: "folder",
                icon: "📥",
                path: "downloads"
            },

            {
                name: "Work",
                type: "folder",
                icon: "💼",
                path: "work"
            },

            {
                name: "Photos",
                type: "folder",
                icon: "📸",
                path: "photos"
            },

            {
                name: "Music",
                type: "folder",
                icon: "♫",
                path: "music"
            },

            {
                name: "Private",
                type: "folder",
                icon: "🔒",
                path: "private"
            }

        ]

    },


    desktop: {

        name: "Desktop",

        parent: "home",

        items: [

            {
                name: "Stream Schedule.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 2.4 MB"
            },

            {
                name: "moodboard.png",
                type: "image",
                icon: "🖼",
                info: "PNG · 4.8 MB"
            },

            {
                name: "untitled.txt",
                type: "file",
                icon: "📝",
                info: "Text · 2 KB"
            }

        ]

    },


    documents: {

        name: "Documents",

        parent: "home",

        items: [

            {
                name: "Personal",
                type: "folder",
                icon: "📁",
                path: "personal"
            },

            {
                name: "Contracts",
                type: "folder",
                icon: "📁",
                path: "contracts"
            },

            {
                name: "Invoices",
                type: "folder",
                icon: "📁",
                path: "invoices"
            },

            {
                name: "Hisae_CV.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 1.2 MB"
            }

        ]

    },


    downloads: {

        name: "Downloads",

        parent: "home",

        items: [

            {
                name: "sponsor_contract.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 3.1 MB"
            },

            {
                name: "stream_overlay.psd",
                type: "file",
                icon: "🎨",
                info: "Photoshop · 18 MB"
            },

            {
                name: "IMG_4829.png",
                type: "image",
                icon: "🖼",
                info: "PNG · 5.2 MB"
            }

        ]

    },


    work: {

        name: "Work",

        parent: "home",

        items: [

            {
                name: "Collaborations",
                type: "folder",
                icon: "📁",
                path: "collaborations"
            },

            {
                name: "Content",
                type: "folder",
                icon: "🎥",
                path: "content"
            },

            {
                name: "Brand Deals",
                type: "folder",
                icon: "💼",
                path: "branddeals"
            },

            {
                name: "Creator_Stats.xlsx",
                type: "file",
                icon: "📊",
                info: "Excel · 842 KB"
            }

        ]

    },


    photos: {

        name: "Photos",

        parent: "home",

        items: [

            {
                name: "2026",
                type: "folder",
                icon: "📁",
                path: "photos2026"
            },

            {
                name: "Seoul",
                type: "folder",
                icon: "📁",
                path: "seoul"
            },

            {
                name: "Friends",
                type: "folder",
                icon: "📁",
                path: "friends"
            },

            {
                name: "Favorites",
                type: "folder",
                icon: "♡",
                path: "favorites"
            }

        ]

    },


    music: {

        name: "Music",

        parent: "home",

        items: [

            {
                name: "Hisae's Playlist",
                type: "folder",
                icon: "🎵",
                path: "playlist"
            },

            {
                name: "stream_music.mp3",
                type: "file",
                icon: "🎵",
                info: "Audio · 8.4 MB"
            }

        ]

    },


    private: {

        name: "Private",

        parent: "home",

        locked: true,

        items: []

    },


    personal: {

        name: "Personal",

        parent: "documents",

        items: [

            {
                name: "journal.txt",
                type: "file",
                icon: "📝",
                info: "Text · 14 KB"
            },

            {
                name: "memories",
                type: "folder",
                icon: "📁",
                path: "memories"
            }

        ]

    },


    contracts: {

        name: "Contracts",

        parent: "documents",

        items: [

            {
                name: "Lumiere_Beauty.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 4.2 MB"
            },

            {
                name: "Agency_Contract.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 2.8 MB"
            }

        ]

    },


    invoices: {

        name: "Invoices",

        parent: "documents",

        items: [

            {
                name: "INV-2026-031.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 84 KB"
            },

            {
                name: "INV-2026-032.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 91 KB"
            }

        ]

    },


    collaborations: {

        name: "Collaborations",

        parent: "work",

        items: [

            {
                name: "Lumière Beauty",
                type: "folder",
                icon: "💄",
                path: "lumiere"
            },

            {
                name: "Korea Air",
                type: "folder",
                icon: "✈️",
                path: "koreaair"
            },

            {
                name: "Aster Studio",
                type: "folder",
                icon: "📁",
                path: "aster"
            }

        ]

    },


    content: {

        name: "Content",

        parent: "work",

        items: [

            {
                name: "YouTube",
                type: "folder",
                icon: "▶️",
                path: "youtube"
            },

            {
                name: "Twitch",
                type: "folder",
                icon: "🎮",
                path: "twitch"
            },

            {
                name: "TikTok",
                type: "folder",
                icon: "♪",
                path: "tiktok"
            }

        ]

    },


    branddeals: {

        name: "Brand Deals",

        parent: "work",

        items: [

            {
                name: "November Campaign",
                type: "file",
                icon: "📄",
                info: "Project · Active"
            },

            {
                name: "December Campaign",
                type: "file",
                icon: "📄",
                info: "Project · Pending"
            }

        ]

    },

        photos2026: {
        name: "2026",
        parent: "photos",
        items: [
            {
                name: "January",
                type: "folder",
                icon: "📁",
                path: "january"
            },
            {
                name: "February",
                type: "folder",
                icon: "📁",
                path: "february"
            },
            {
                name: "Summer",
                type: "folder",
                icon: "📁",
                path: "summer"
            },
            {
                name: "IMG_2026_0923.jpg",
                type: "image",
                icon: "🖼",
                info: "JPEG · 3.8 MB"
            }
        ]
    },

    seoul: {
        name: "Seoul",
        parent: "photos",
        items: [
            {
                name: "Seoul Trip",
                type: "folder",
                icon: "📁",
                path: "seoultrip"
            },
            {
                name: "IMG_2214.jpg",
                type: "image",
                icon: "🖼",
                info: "JPEG · 4.1 MB"
            },
            {
                name: "IMG_2248.jpg",
                type: "image",
                icon: "🖼",
                info: "JPEG · 5.7 MB"
            }
        ]
    },

    friends: {
        name: "Friends",
        parent: "photos",
        items: [
            {
                name: "2025",
                type: "folder",
                icon: "📁",
                path: "friends2025"
            },
            {
                name: "2026",
                type: "folder",
                icon: "📁",
                path: "friends2026"
            }
        ]
    },

    favorites: {
        name: "Favorites",
        parent: "photos",
        items: [
            {
                name: "favorite_01.jpg",
                type: "image",
                icon: "♡",
                info: "JPEG · 6.2 MB"
            },
            {
                name: "favorite_02.jpg",
                type: "image",
                icon: "♡",
                info: "JPEG · 4.8 MB"
            }
        ]
    },

    playlist: {
        name: "Hisae's Playlist",
        parent: "music",
        items: [
            {
                name: "Late Night Drive",
                type: "file",
                icon: "🎵",
                info: "Playlist · 42 songs"
            },
            {
                name: "K-pop",
                type: "file",
                icon: "🎵",
                info: "Playlist · 87 songs"
            },
            {
                name: "Comfort Songs",
                type: "file",
                icon: "🎵",
                info: "Playlist · 31 songs"
            }
        ]
    },

    lumiere: {
        name: "Lumière Beauty",
        parent: "collaborations",
        items: [
            {
                name: "Campaign Brief.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 2.1 MB"
            },
            {
                name: "Product Shots",
                type: "folder",
                icon: "📁",
                path: "lumierephotos"
            },
            {
                name: "Deliverables",
                type: "folder",
                icon: "📁",
                path: "lumieredeliverables"
            }
        ]
    },

    koreaair: {
        name: "Korea Air",
        parent: "collaborations",
        items: [
            {
                name: "Campaign Brief.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 1.8 MB"
            },
            {
                name: "Flight Details.pdf",
                type: "file",
                icon: "✈️",
                info: "PDF · 640 KB"
            }
        ]
    },

    aster: {
        name: "Aster Studio",
        parent: "collaborations",
        items: [
            {
                name: "Contract.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 3.2 MB"
            },
            {
                name: "Moodboard",
                type: "folder",
                icon: "🎨",
                path: "astermoodboard"
            }
        ]
    },

    youtube: {
        name: "YouTube",
        parent: "content",
        items: [
            {
                name: "December Videos",
                type: "folder",
                icon: "📁",
                path: "decembervideos"
            },
            {
                name: "Thumbnail.psd",
                type: "file",
                icon: "🎨",
                info: "Photoshop · 12 MB"
            },
            {
                name: "Video Ideas.txt",
                type: "file",
                icon: "📝",
                info: "Text · 8 KB"
            }
        ]
    },

    twitch: {
        name: "Twitch",
        parent: "content",
        items: [
            {
                name: "Stream Schedule.pdf",
                type: "file",
                icon: "📄",
                info: "PDF · 2.4 MB"
            },
            {
                name: "Overlays",
                type: "folder",
                icon: "🎨",
                path: "overlays"
            },
            {
                name: "Stream Clips",
                type: "folder",
                icon: "🎬",
                path: "clips"
            }
        ]
    },

    tiktok: {
        name: "TikTok",
        parent: "content",
        items: [
            {
                name: "Drafts",
                type: "folder",
                icon: "📁",
                path: "tiktokdrafts"
            },
            {
                name: "December Ideas.txt",
                type: "file",
                icon: "📝",
                info: "Text · 4 KB"
            }
        ]
    },

    memories: {
        name: "Memories",
        parent: "personal",
        items: [
            {
                name: "Childhood",
                type: "folder",
                icon: "📁",
                path: "childhood"
            },
            {
                name: "2024",
                type: "folder",
                icon: "📁",
                path: "memories2024"
            },
            {
                name: "2025",
                type: "folder",
                icon: "📁",
                path: "memories2025"
            }
        ]
    }

    

};

/* =========================================
   FINDER STATE
========================================= */

let currentFinderPath = "home";

let finderHistory = ["home"];

let finderHistoryIndex = 0;



/* =========================================
   RENDER FINDER
========================================= */

function renderFinder(path = "home") {

    const folder = finderData[path];

    if (!folder) return;


    currentFinderPath = path;


    const content =
        document.getElementById(
            "finderContent"
        );


    const pathDisplay =
        document.getElementById(
            "finderPath"
        );


    const itemCount =
        document.getElementById(
            "finderItemCount"
        );


    /* =====================================
       LOCKED FOLDER
    ====================================== */

    if (folder.locked) {

        content.innerHTML = `

            <div class="finder-locked">

                <div class="locked-icon">
                    🔒
                </div>

                <h2>
                    Private
                </h2>

                <p>
                    This folder is protected.
                </p>

                <button
                    class="unlock-button"
                    id="unlockPrivate"
                >
                    Enter Password
                </button>

            </div>

        `;


        itemCount.textContent =
            "Protected";


        document
            .getElementById("unlockPrivate")
            .addEventListener(
                "click",
                () => {

                    const password =
                        prompt(
                            "Password required:"
                        );


                    if (
                        password === "hisae"
                    ) {

                        alert(
                            "Access granted."
                        );

                        folder.locked = false;

                        renderFinder(path);

                    } else {

                        alert(
                            "Incorrect password."
                        );

                    }

                }
            );


        pathDisplay.textContent =
            folder.name;


        return;

    }



    /* =====================================
       PATH
    ====================================== */

    pathDisplay.textContent =
        folder.name;



    /* =====================================
       COUNT
    ====================================== */

    itemCount.textContent =
        `${folder.items.length} ${
            folder.items.length === 1
                ? "item"
                : "items"
        }`;



    /* =====================================
       EMPTY
    ====================================== */

    if (folder.items.length === 0) {

        content.innerHTML = `

            <div class="finder-empty">

                <span>
                    ♡
                </span>

                <p>
                    This folder is empty.
                </p>

            </div>

        `;

        return;

    }



    /* =====================================
       ITEMS
    ====================================== */

    content.innerHTML =
        folder.items.map(
            (item, index) => `

                <div
                    class="finder-item"
                    data-index="${index}"
                    data-type="${item.type}"
                >

                    <div class="finder-item-icon">

                        ${item.icon}

                    </div>


                    <div class="finder-item-name">

                        ${item.name}

                    </div>


                    ${
                        item.info
                        ? `
                            <div class="finder-item-info">
                                ${item.info}
                            </div>
                        `
                        : ""
                    }

                </div>

            `
        ).join("");



    /* =====================================
       ITEM EVENTS
    ====================================== */

    document.querySelectorAll(".finder-item").forEach(itemElement => {

        itemElement.addEventListener("click", () => {

            document
                .querySelectorAll(".finder-item")
                .forEach(item => item.classList.remove("selected"));

            itemElement.classList.add("selected");
        });

        itemElement.addEventListener("dblclick", () => {

            const index = Number(itemElement.dataset.index);
            const item = folder.items[index];

            if (item.type === "folder") {
                navigateFinder(item.path);
            } else {
                openFinderFile(item);
            }
        });

    });

}



/* =========================================
   NAVIGATION
========================================= */

function navigateFinder(path) {

    if (!finderData[path]) return;


    finderHistory =
        finderHistory.slice(
            0,
            finderHistoryIndex + 1
        );


    finderHistory.push(path);

    finderHistoryIndex++;


    renderFinder(path);

}



/* =========================================
   BACK
========================================= */

document
    .getElementById("finderBack")
    .addEventListener(
        "click",
        () => {

            if (
                finderHistoryIndex <= 0
            ) return;


            finderHistoryIndex--;


            renderFinder(
                finderHistory[
                    finderHistoryIndex
                ]
            );

        }
    );



/* =========================================
   SIDEBAR
========================================= */

document
    .querySelectorAll(
        ".sidebar-item"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const path =
                    button.dataset.path;


                document
                    .querySelectorAll(
                        ".sidebar-item"
                    )
                    .forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                button.classList.add(
                    "active"
                );


                navigateFinder(path);

            }
        );

    });



/* =========================================
   FILE PREVIEW
========================================= */

function openFinderFile(item) {

    const quickLook = document.getElementById("quickLook");
    const quickLookTitle = document.getElementById("quickLookTitle");
    const quickLookContent = document.getElementById("quickLookContent");

    quickLookTitle.textContent = item.name;

    let content = "";

    // =====================================
    // IMAGE
    // =====================================

    if (item.type === "image") {

        content = `
            <div class="quick-look-icon">
                ${item.icon}
            </div>

            <div class="quick-look-name">
                ${item.name}
            </div>

            <div class="quick-look-info">
                ${item.info || "Image"}
            </div>

            <div class="quick-look-generic">
                <p>🖼️ Image preview</p>
                <p>
                    <strong>Preview unavailable</strong>
                </p>
                <p>
                    Add an image URL later to display the actual photo.
                </p>
            </div>
        `;
    }


    // =====================================
    // TEXT
    // =====================================

    else if (
        item.name.endsWith(".txt") ||
        item.name.endsWith(".md")
    ) {

        content = `
            <div class="quick-look-icon">
                ${item.icon}
            </div>

            <div class="quick-look-name">
                ${item.name}
            </div>

            <div class="quick-look-info">
                ${item.info || "Text document"}
            </div>

            <div class="quick-look-document">

                <h3>Notes</h3>

                <p>
                    This document contains personal notes
                    belonging to Hisae.
                </p>

                <p>
                    <strong>Last modified:</strong>
                    November 21, 2026
                </p>

                <p>
                    <strong>Status:</strong>
                    Private
                </p>

            </div>
        `;
    }


    // =====================================
    // PDF
    // =====================================

    else if (item.name.endsWith(".pdf")) {

        content = `
            <div class="quick-look-icon">
                📄
            </div>

            <div class="quick-look-name">
                ${item.name}
            </div>

            <div class="quick-look-info">
                ${item.info || "PDF Document"}
            </div>

            <div class="quick-look-document">

                <h3>Document Preview</h3>

                <p>
                    This is a preview of
                    <strong>${item.name}</strong>.
                </p>

                <p>
                    <strong>Document type:</strong>
                    PDF
                </p>

                <p>
                    <strong>Owner:</strong>
                    Hisae
                </p>

            </div>
        `;
    }


    // =====================================
    // OTHER FILES
    // =====================================

    else {

        content = `
            <div class="quick-look-icon">
                ${item.icon || "📄"}
            </div>

            <div class="quick-look-name">
                ${item.name}
            </div>

            <div class="quick-look-info">
                ${item.info || "File"}
            </div>

            <div class="quick-look-generic">

                <p>
                    No preview available.
                </p>

                <p>
                    Double-click to open this file.
                </p>

            </div>
        `;
    }

    quickLookContent.innerHTML = content;

    quickLook.style.display = "block";

    bringToFront(quickLook);
}



/* =========================================
   SEARCH
========================================= */

document
    .getElementById("finderSearch")
    .addEventListener(
        "input",
        (event) => {

            const search =
                event.target.value
                    .toLowerCase()
                    .trim();


            const folder =
                finderData[
                    currentFinderPath
                ];


            if (!folder) return;


            document
                .querySelectorAll(
                    ".finder-item"
                )
                .forEach(
                    itemElement => {

                        const index =
                            Number(
                                itemElement
                                    .dataset
                                    .index
                            );


                        const item =
                            folder.items[
                                index
                            ];


                        const matches =
                            item.name
                                .toLowerCase()
                                .includes(
                                    search
                                );


                        itemElement.style.display =
                            matches
                                ? ""
                                : "none";

                    }
                );

        }
    );

document.getElementById("finderForward").addEventListener("click", () => {
    if (finderHistoryIndex >= finderHistory.length - 1) return;

    finderHistoryIndex++;
    renderFinder(finderHistory[finderHistoryIndex]);
});

function updateFinderNavigation() {
    const backButton = document.getElementById("finderBack");
    const forwardButton = document.getElementById("finderForward");

    backButton.disabled = finderHistoryIndex <= 0;
    forwardButton.disabled =
        finderHistoryIndex >= finderHistory.length - 1;
}

document.getElementById("finderBack").addEventListener("click", () => {
    if (finderHistoryIndex <= 0) return;

    finderHistoryIndex--;
    renderFinder(finderHistory[finderHistoryIndex]);
    updateFinderNavigation();
});

document.getElementById("finderForward").addEventListener("click", () => {
    if (finderHistoryIndex >= finderHistory.length - 1) return;

    finderHistoryIndex++;
    renderFinder(finderHistory[finderHistoryIndex]);
    updateFinderNavigation();
});



/* =========================================
   INITIALIZE
========================================= */

renderFinder("home");