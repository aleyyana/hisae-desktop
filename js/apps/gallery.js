/* =========================================
   GALLERY DATA
========================================= */

const photos = [

    {
        id: 1,
        name: "photo-01",
        album: "photos",
        favorite: true,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
    },

    {
        id: 2,
        name: "photo-02",
        album: "photos",
        favorite: false,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1483985988355-763728e1935b"
    },

    {
        id: 3,
        name: "photo-03",
        album: "photos",
        favorite: true,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
    },

    {
        id: 4,
        name: "photo-04",
        album: "photos",
        favorite: false,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
    },

    {
        id: 5,
        name: "photo-05",
        album: "screenshots",
        favorite: false,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },

    {
        id: 6,
        name: "photo-06",
        album: "screenshots",
        favorite: true,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df"
    },

    {
        id: 7,
        name: "photo-07",
        album: "photos",
        favorite: false,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
    },

    {
        id: 8,
        name: "photo-08",
        album: "photos",
        favorite: true,
        hidden: false,
        deleted: false,
        src: "https://images.unsplash.com/photo-1509631179647-0177331693ae"
    },

    /* =====================================
       HIDDEN PHOTO
    ===================================== */

    {
        id: 9,
        name: "hidden-01",
        album: "photos",
        favorite: false,
        hidden: true,
        deleted: false,
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },

    /* =====================================
       DELETED PHOTO
    ===================================== */

    {
        id: 10,
        name: "deleted-01",
        album: "photos",
        favorite: false,
        hidden: false,
        deleted: true,
        src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
    }

];

// ==========================================
// DESKTOP WIDGET CONNECTION
// ==========================================

window.hisaeGalleryPhotos = photos;


/* =========================================
   STATE
========================================= */

let currentAlbum = "all";

let currentPhotos = [];

let currentPhotoIndex = 0;

const GALLERY_PASSWORD = "hisae";

const PRIVATE_LOCK_DELAY = 3 * 60 * 1000; // 3 minutes

let privateLockTimer = null;


/* =========================================
   INIT
========================================= */

export function initGallery() {

    setupAlbums();

    setupLightbox();

     setupPassword();

    renderGallery();

}


/* =========================================
   ALBUMS
========================================= */

function setupAlbums() {

    const albums =
        document.querySelectorAll(
            ".gallery-album"
        );


    albums.forEach(album => {

        album.addEventListener(
            "click",
            () => {

                /* Remove active state */

                albums.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


                /* Activate clicked album */

                album.classList.add(
                    "active"
                );


                /* Change current album */

                currentAlbum =
                    album.dataset.album;


                /* Render */

                renderGallery();

            }
        );

    });

}


/* =========================================
   FILTER PHOTOS
========================================= */

function getFilteredPhotos() {

    /* ================================
       ALL PHOTOS
    ================================= */

    if (currentAlbum === "all") {

        return photos.filter(photo =>

            photo.hidden !== true &&
            photo.deleted !== true

        );

    }


    /* ================================
       FAVORITES
    ================================= */

    if (currentAlbum === "favorites") {

        return photos.filter(photo =>

            photo.favorite === true &&
            photo.hidden !== true &&
            photo.deleted !== true

        );

    }


    /* ================================
       HIDDEN
    ================================= */

    if (currentAlbum === "hidden") {

        return photos.filter(photo =>

            photo.hidden === true &&
            photo.deleted !== true

        );

    }


    /* ================================
       RECENTLY DELETED
    ================================= */

    if (currentAlbum === "deleted") {

        return photos.filter(photo =>

            photo.deleted === true

        );

    }


    /* ================================
       NORMAL ALBUM
    ================================= */

    return photos.filter(photo =>

        photo.album === currentAlbum &&
        photo.hidden !== true &&
        photo.deleted !== true

    );

}


/* =========================================
   RENDER GALLERY
========================================= */

function renderGallery() {

    const grid =
        document.getElementById(
            "gallery-grid"
        );

    const title =
        document.getElementById(
            "gallery-title"
        );

    const count =
        document.getElementById(
            "gallery-count"
        );


    if (!grid) return;


    /* Get filtered photos */

    currentPhotos =
        getFilteredPhotos();


    /* Album names */

    const albumNames = {

        all: "All Photos",

        favorites: "Favorites",

        screenshots: "Screenshots",

        photos: "Photos",

        hidden: "Hidden",

        deleted: "Recently Deleted"

    };


    /* Update title */

    if (title) {

        title.textContent =
            albumNames[currentAlbum];

    }


    /* Update count */

    if (count) {

        count.textContent =
            `${currentPhotos.length} ${
                currentPhotos.length === 1
                    ? "photo"
                    : "photos"
            }`;

    }


    /* Clear gallery */

    grid.innerHTML = "";


    /* Empty state */

    if (currentPhotos.length === 0) {

        grid.innerHTML = `
            <div class="gallery-empty">
                No photos here.
            </div>
        `;

        return;

    }


    /* Create photo items */

    currentPhotos.forEach(
        (photo, index) => {

            const item =
                document.createElement(
                    "button"
                );


            item.className =
                "gallery-item";


            item.type = "button";


            item.innerHTML = `

                <img
                    src="${photo.src}"
                    alt="${photo.name}"
                    loading="lazy"
                >

                <span
                    class="gallery-item-name"
                >
                    ${photo.name}
                </span>

            `;


            /* Open lightbox */

            item.addEventListener(
                "click",
                () => {

                    openLightbox(index);

                }
            );


            grid.appendChild(item);

        }
    );

}


/* =========================================
   LIGHTBOX
========================================= */

function setupLightbox() {

    const lightbox =
        document.getElementById(
            "gallery-lightbox"
        );


    const closeButton =
        document.getElementById(
            "gallery-lightbox-close"
        );


    const previousButton =
        document.getElementById(
            "gallery-previous"
        );


    const nextButton =
        document.getElementById(
            "gallery-next"
        );


    if (!lightbox) return;


    /* ================================
       CLOSE BUTTON
    ================================= */

    closeButton?.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            closeLightbox();

        }
    );


    /* ================================
       PREVIOUS
    ================================= */

    previousButton?.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            showPreviousPhoto();

        }
    );


    /* ================================
       NEXT
    ================================= */

    nextButton?.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            showNextPhoto();

        }
    );


    /* ================================
       CLICK OUTSIDE IMAGE
    ================================= */

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                lightbox
            ) {

                closeLightbox();

            }

        }
    );


    /* ================================
       KEYBOARD
    ================================= */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox.classList.contains(
                    "open"
                )
            ) {

                return;

            }


            /* Escape */

            if (
                event.key === "Escape"
            ) {

                closeLightbox();

                return;

            }


            /* Previous */

            if (
                event.key === "ArrowLeft"
            ) {

                showPreviousPhoto();

                return;

            }


            /* Next */

            if (
                event.key === "ArrowRight"
            ) {

                showNextPhoto();

                return;

            }

        }
    );

}


/* =========================================
   OPEN LIGHTBOX
========================================= */

function openLightbox(index) {

    if (
        currentPhotos.length === 0
    ) {

        return;

    }


    /* Store current photo */

    currentPhotoIndex = index;


    /* Update image */

    updateLightbox();


    /* Open */

    const lightbox =
        document.getElementById(
            "gallery-lightbox"
        );


    if (!lightbox) return;


    lightbox.classList.add(
        "open"
    );

}


/* =========================================
   UPDATE LIGHTBOX
========================================= */

function updateLightbox() {

    const photo =
        currentPhotos[
            currentPhotoIndex
        ];


    if (!photo) return;


    const image =
        document.getElementById(
            "gallery-preview"
        );


    const name =
        document.getElementById(
            "gallery-preview-name"
        );


    if (!image || !name) {

        return;

    }


    /* Image */

    image.src =
        photo.src;


    image.alt =
        photo.name;


    /* Name */

    name.textContent =
        photo.name;

}


/* =========================================
   PREVIOUS PHOTO
========================================= */

function showPreviousPhoto() {

    if (
        currentPhotos.length === 0
    ) {

        return;

    }


    currentPhotoIndex--;


    /* Loop to end */

    if (
        currentPhotoIndex < 0
    ) {

        currentPhotoIndex =
            currentPhotos.length - 1;

    }


    updateLightbox();

}


/* =========================================
   NEXT PHOTO
========================================= */

function showNextPhoto() {

    if (
        currentPhotos.length === 0
    ) {

        return;

    }


    currentPhotoIndex++;


    /* Loop to beginning */

    if (
        currentPhotoIndex >=
        currentPhotos.length
    ) {

        currentPhotoIndex = 0;

    }


    updateLightbox();

}


/* =========================================
   CLOSE LIGHTBOX
========================================= */

function closeLightbox() {

    const lightbox =
        document.getElementById(
            "gallery-lightbox"
        );


    if (!lightbox) return;


    lightbox.classList.remove(
        "open"
    );

}

/* =========================================
   PASSWORD PROTECTION
========================================= */

function setupPassword() {

    const overlay =
        document.getElementById(
            "gallery-password-overlay"
        );

    const input =
        document.getElementById(
            "gallery-password"
        );

    const submit =
        document.getElementById(
            "gallery-password-submit"
        );

    const cancel =
        document.getElementById(
            "gallery-password-cancel"
        );

    const error =
        document.getElementById(
            "gallery-password-error"
        );


    if (
        !overlay ||
        !input ||
        !submit ||
        !cancel
    ) {
        return;
    }


    /* ================================
       INTERCEPT PRIVATE ALBUMS
    ================================= */

    const albums =
        document.querySelectorAll(
            ".gallery-album"
        );


    albums.forEach(album => {

        const albumName =
            album.dataset.album;


        if (
            albumName !== "hidden" &&
            albumName !== "deleted"
        ) {

            return;

        }


        album.addEventListener(
            "click",
            event => {

                event.preventDefault();
                event.stopImmediatePropagation();


                /* If already unlocked */

            if (
                sessionStorage.getItem(
                    "gallery-unlocked"
                ) === "true"
            ) {

                resetPrivateLockTimer();

                unlockAlbum(albumName);

                return;

            }


                /* Remember requested album */

                overlay.dataset.album =
                    albumName;


                /* Reset */

                input.value = "";

                error.classList.remove(
                    "show"
                );


                /* Open */

                overlay.classList.add(
                    "open"
                );


                /* Focus */

                setTimeout(() => {

                    input.focus();

                }, 100);

            }
        );

    });


    /* ================================
       SUBMIT
    ================================= */

    submit.addEventListener(
        "click",
        () => {

            checkPassword();

        }
    );


    /* ================================
       ENTER
    ================================= */

    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                checkPassword();

            }

        }
    );


    /* ================================
       CANCEL
    ================================= */

    cancel.addEventListener(
        "click",
        () => {

            closePassword();

        }
    );

}


/* =========================================
   CHECK PASSWORD
========================================= */

function checkPassword() {

    const overlay =
        document.getElementById(
            "gallery-password-overlay"
        );

    const input =
        document.getElementById(
            "gallery-password"
        );

    const error =
        document.getElementById(
            "gallery-password-error"
        );


    if (!overlay || !input) return;


    if (
        input.value ===
        GALLERY_PASSWORD
    ) {

        /* Get requested album */

        const album =
            overlay.dataset.album;
        
        
        unlockPrivateGallery();


        /* Close password */

        closePassword();


        /* Open album */

        if (album) {

            unlockAlbum(album);

        }

    }

    else {

        error?.classList.add(
            "show"
        );

        input.value = "";

        input.focus();

    }

}


/* =========================================
   UNLOCK ALBUM
========================================= */

function unlockAlbum(albumName) {

    const albums =
        document.querySelectorAll(
            ".gallery-album"
        );


    albums.forEach(album => {

        album.classList.remove(
            "active"
        );


        if (
            album.dataset.album ===
            albumName
        ) {

            album.classList.add(
                "active"
            );

        }

    });


    currentAlbum =
        albumName;


    renderGallery();

}


/* =========================================
   CLOSE PASSWORD
========================================= */

function closePassword() {

    const overlay =
        document.getElementById(
            "gallery-password-overlay"
        );

    const input =
        document.getElementById(
            "gallery-password"
        );

    const error =
        document.getElementById(
            "gallery-password-error"
        );


    if (!overlay) return;


    overlay.classList.remove(
        "open"
    );


    if (input) {

        input.value = "";

    }


    if (error) {

        error.classList.remove(
            "show"
        );

    }

}

/* =========================================
   PRIVATE GALLERY LOCK
========================================= */

function unlockPrivateGallery() {

    sessionStorage.setItem(
        "gallery-unlocked",
        "true"
    );

    resetPrivateLockTimer();

}


/* =========================================
   RESET LOCK TIMER
========================================= */

function resetPrivateLockTimer() {

    if (privateLockTimer) {

        clearTimeout(
            privateLockTimer
        );

    }


    privateLockTimer =
        setTimeout(
            lockPrivateGallery,
            PRIVATE_LOCK_DELAY
        );

}


/* =========================================
   LOCK PRIVATE GALLERY
========================================= */

function lockPrivateGallery() {

    sessionStorage.removeItem(
        "gallery-unlocked"
    );


    privateLockTimer = null;


    /*
        If the user is currently
        inside Hidden or Recently Deleted,
        return them to All Photos.
    */

    if (
        currentAlbum === "hidden" ||
        currentAlbum === "deleted"
    ) {

        currentAlbum = "all";


        const albums =
            document.querySelectorAll(
                ".gallery-album"
            );


        albums.forEach(album => {

            album.classList.remove(
                "active"
            );


            if (
                album.dataset.album === "all"
            ) {

                album.classList.add(
                    "active"
                );

            }

        });


        renderGallery();

    }

}