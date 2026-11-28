let highestZIndex = 100;

export function initWindowManager() {

    const windows = document.querySelectorAll(".window");

    console.log("Windows found:", windows.length);

    windows.forEach(windowElement => {

        setupWindow(windowElement);

    });

}


/* =========================================================
   SETUP
========================================================= */

function setupWindow(windowElement) {

    const header = windowElement.querySelector(".window-header");

    const closeButton = windowElement.querySelector(".close");
    const minimizeButton = windowElement.querySelector(".minimize");
    const maximizeButton = windowElement.querySelector(".maximize");


    /* -----------------------------------------
       CLICK → FRONT
    ----------------------------------------- */

    windowElement.addEventListener("mousedown", () => {

        bringToFront(windowElement);

    });


    /* -----------------------------------------
       CLOSE
    ----------------------------------------- */

    closeButton?.addEventListener("click", (event) => {

        event.stopPropagation();

        closeWindow(windowElement);

    });


    /* -----------------------------------------
       MINIMIZE
    ----------------------------------------- */

    minimizeButton?.addEventListener("click", (event) => {

        event.stopPropagation();

        minimizeWindow(windowElement);

    });


    /* -----------------------------------------
       MAXIMIZE
    ----------------------------------------- */

    maximizeButton?.addEventListener("click", (event) => {

        event.stopPropagation();

        toggleMaximize(windowElement);

    });


    /* -----------------------------------------
       DRAG
    ----------------------------------------- */

    if (header) {

        makeDraggable(
            windowElement,
            header
        );

    }

}


/* =========================================================
   OPEN WINDOW
========================================================= */

export function openWindow(id) {

    const windowElement = document.getElementById(id);

    if (!windowElement) {

        console.warn(`Window "${id}" not found.`);

        return;

    }

    windowElement.style.display = "block";

    bringToFront(windowElement);

}


/* =========================================================
   CLOSE WINDOW
========================================================= */

function closeWindow(windowElement) {

    windowElement.style.display = "none";

}


/* =========================================================
   MINIMIZE
========================================================= */

function minimizeWindow(windowElement) {

    windowElement.style.display = "none";

}


/* =========================================================
   BRING TO FRONT
========================================================= */

function bringToFront(windowElement) {

    highestZIndex++;

    windowElement.style.zIndex = highestZIndex;

}


/* =========================================================
   MAXIMIZE
========================================================= */

function toggleMaximize(windowElement) {

    windowElement.classList.toggle("maximized");

}


/* =========================================================
   DRAG
========================================================= */

function makeDraggable(windowElement, header) {

    let isDragging = false;

    let offsetX = 0;
    let offsetY = 0;


    header.addEventListener("mousedown", (event) => {

        if (event.target.closest(".window-button")) {
            return;
        }

        if (windowElement.classList.contains("maximized")) {
            return;
        }

        isDragging = true;

        const rect = windowElement.getBoundingClientRect();

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;

        bringToFront(windowElement);

    });


    document.addEventListener("mousemove", (event) => {

        if (!isDragging) return;

        const x = event.clientX - offsetX;
        const y = event.clientY - offsetY;

        windowElement.style.left = `${x}px`;
        windowElement.style.top = `${y}px`;

    });


    document.addEventListener("mouseup", () => {

        isDragging = false;

    });

}