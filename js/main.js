/* =========================================
   CLOCK
========================================= */

function updateClock() {

    const now = new Date();


    document.getElementById("time").textContent =
        now.toLocaleTimeString("fr-BE", {
            hour: "2-digit",
            minute: "2-digit"
        });


    document.getElementById("date").textContent =
        now.toLocaleDateString("fr-BE", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });

}


updateClock();

setInterval(updateClock, 1000);



/* =========================================
   WINDOW SYSTEM
========================================= */

const windows =
    document.querySelectorAll(".window");


let highestZ = 100;



/* =========================================
   FOCUS
========================================= */

function focusWindow(windowElement) {

    highestZ++;

    windowElement.style.zIndex = highestZ;

}



/* =========================================
   OPEN APP
========================================= */

function openApp(appName) {

    const windowElement =
        document.getElementById(appName);


    if (!windowElement) return;


    windowElement.style.display = "block";


    focusWindow(windowElement);


    windowElement.classList.remove(
        "window-opening"
    );


    void windowElement.offsetWidth;


    windowElement.classList.add(
        "window-opening"
    );

}



/* =========================================
   CLOSE APP
========================================= */

function closeApp(windowElement) {

    windowElement.style.display = "none";

}



/* =========================================
   MINIMIZE
========================================= */

function minimizeApp(windowElement) {

    windowElement.style.display = "none";

}



/* =========================================
   MAXIMIZE
========================================= */

function maximizeApp(windowElement) {

    windowElement.classList.toggle(
        "maximized"
    );

}



/* =========================================
   WINDOW EVENTS
========================================= */

windows.forEach(windowElement => {


    /* focus */

    windowElement.addEventListener(
        "mousedown",
        () => {

            focusWindow(windowElement);

        }
    );


    const header =
        windowElement.querySelector(
            ".window-header"
        );


    const closeButton =
        windowElement.querySelector(
            ".close"
        );


    const minimizeButton =
        windowElement.querySelector(
            ".minimize"
        );


    const maximizeButton =
        windowElement.querySelector(
            ".maximize"
        );



    /* CLOSE */

    closeButton.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            closeApp(windowElement);

        }
    );



    /* MINIMIZE */

    minimizeButton.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            minimizeApp(windowElement);

        }
    );



    /* MAXIMIZE */

    maximizeButton.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            maximizeApp(windowElement);

        }
    );



    /* =====================================
       DRAG
    ====================================== */

    let isDragging = false;

    let offsetX = 0;

    let offsetY = 0;


    header.addEventListener(
        "mousedown",
        (event) => {


            if (
                event.target.classList.contains(
                    "window-button"
                )
            ) {

                return;

            }


            if (
                windowElement.classList.contains(
                    "maximized"
                )
            ) {

                return;

            }


            isDragging = true;


            offsetX =
                event.clientX -
                windowElement.offsetLeft;


            offsetY =
                event.clientY -
                windowElement.offsetTop;


            focusWindow(windowElement);


        }
    );



    document.addEventListener(
        "mousemove",
        (event) => {


            if (!isDragging) return;


            let x =
                event.clientX -
                offsetX;


            let y =
                event.clientY -
                offsetY;



            const maxX =
                window.innerWidth -
                windowElement.offsetWidth;


            const maxY =
                window.innerHeight -
                windowElement.offsetHeight;



            x =
                Math.max(
                    0,
                    Math.min(x, maxX)
                );


            y =
                Math.max(
                    34,
                    Math.min(y, maxY)
                );



            windowElement.style.left =
                `${x}px`;


            windowElement.style.top =
                `${y}px`;

        }
    );



    document.addEventListener(
        "mouseup",
        () => {

            isDragging = false;

        }
    );

});



/* =========================================
   DOCK
========================================= */

document
    .querySelectorAll(
        ".dock-item[data-app]"
    )
    .forEach(dockItem => {


        dockItem.addEventListener(
            "click",
            () => {

                const appName =
                    dockItem.dataset.app;


                openApp(appName);

            }
        );

    });



/* =========================================
   DESKTOP ICONS
========================================= */

document
    .querySelectorAll(
        ".desktop-icon[data-app]"
    )
    .forEach(icon => {


        icon.addEventListener(
            "dblclick",
            () => {

                const appName =
                    icon.dataset.app;


                openApp(appName);

            }
        );

    });