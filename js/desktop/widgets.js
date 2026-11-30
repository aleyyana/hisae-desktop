/* =========================================================
   HISAE DESKTOP WIDGETS
========================================================= */


/* =========================================================
   CONFIGURATION
========================================================= */

const STORAGE_KEY = "hisae-desktop-widgets";

const DEFAULT_POSITIONS = {

    clock: {
        x: 260,
        y: 100
    },

    music: {
        x: 520,
        y: 100
    },

    todo: {
        x: 260,
        y: 270
    },

    gallery: {
        x: 850,
        y: 100
    },

    devices: {
        x: 850,
        y: 370
    },

    weather: {
        x: 260,
        y: 535
    }

};


/* =========================================================
   INIT
========================================================= */

export function initWidgets() {

    const widgets =
        document.querySelectorAll(".desktop-widget");

    if (!widgets.length) {
        return;
    }

    setupClock();
    setupTodo();
    setupGallery();
    setupDevices();
    setupWeather();
    setupWidgetDragging();
    setupWidgetOpenButtons();

    loadWidgetPositions();

}


/* =========================================================
   CLOCK
========================================================= */

function setupClock() {

    const timeElement =
        document.getElementById("widget-clock-time");

    const dateElement =
        document.getElementById("widget-clock-date");

    if (!timeElement || !dateElement) {
        return;
    }


    function updateClock() {

        const now = new Date();

        const time =
            now.toLocaleTimeString(
                "en-GB",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );

        const date =
            now.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric"
                }
            );


        timeElement.textContent = time;
        dateElement.textContent = date;


        window.dispatchEvent(
            new CustomEvent("clock:update", {
                detail: {
                    time,
                    date,
                    timestamp: now
                }
            })
        );

    }


    updateClock();

    setInterval(updateClock, 1000);

}


/* =========================================================
   TODO
========================================================= */

const DEFAULT_TODOS = [

    {
        id: 1,
        text: "Finish Carrd",
        completed: false
    },

    {
        id: 2,
        text: "Reply to Yuna",
        completed: false
    },

    {
        id: 3,
        text: "Upload photos",
        completed: true
    },

    {
        id: 4,
        text: "Finish website",
        completed: false
    },

    {
        id: 5,
        text: "Buy shampoo",
        completed: false
    }

];


function getTodos() {

    try {

        const saved =
            localStorage.getItem("hisae-todos");

        if (saved) {
            return JSON.parse(saved);
        }

    } catch (error) {

        console.warn(
            "Could not load todos.",
            error
        );

    }

    return DEFAULT_TODOS;

}


function saveTodos(todos) {

    localStorage.setItem(
        "hisae-todos",
        JSON.stringify(todos)
    );

}


function setupTodo() {

    const list =
        document.getElementById("widget-todo-list");

    const form =
        document.getElementById("widget-todo-form");

    const input =
        document.getElementById("widget-todo-input");


    if (!list || !form || !input) {
        return;
    }


    let todos = getTodos();


    function renderTodos() {

        list.innerHTML = "";


        todos.forEach(todo => {

            const item =
                document.createElement("div");

            item.className =
                "todo-item";


            if (todo.completed) {
                item.classList.add("completed");
            }


            const checkbox =
                document.createElement("button");

            checkbox.className =
                "todo-check";

            checkbox.textContent =
                todo.completed ? "✓" : "";


            checkbox.addEventListener(
                "click",
                () => {

                    todo.completed =
                        !todo.completed;

                    saveTodos(todos);

                    renderTodos();

                }
            );


            const text =
                document.createElement("span");

            text.className =
                "todo-text";

            text.textContent =
                todo.text;


            const deleteButton =
                document.createElement("button");

            deleteButton.className =
                "todo-delete";

            deleteButton.textContent =
                "×";


            deleteButton.addEventListener(
                "click",
                () => {

                    todos =
                        todos.filter(
                            item =>
                                item.id !== todo.id
                        );

                    saveTodos(todos);

                    renderTodos();

                }
            );


            item.appendChild(checkbox);
            item.appendChild(text);
            item.appendChild(deleteButton);

            list.appendChild(item);

        });

    }


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const text =
                input.value.trim();


            if (!text) {
                return;
            }


            todos.push({

                id:
                    Date.now(),

                text,

                completed:
                    false

            });


            saveTodos(todos);

            renderTodos();

            input.value = "";

        }
    );


    renderTodos();

}


/* =========================================================
   GALLERY
========================================================= */

function setupGallery() {

    const grid =
        document.getElementById(
            "widget-gallery-grid"
        );

    const count =
        document.getElementById(
            "widget-gallery-count"
        );


    if (!grid || !count) {
        return;
    }


    /*
       On récupère le tableau global
       de gallery.js s'il existe.
    */

    function renderGallery() {

        grid.innerHTML = "";


        const galleryPhotos =
            window.hisaeGalleryPhotos || [];


        const visiblePhotos =
            galleryPhotos.filter(
                photo =>
                    !photo.hidden &&
                    !photo.deleted
            );


        const selectedPhotos =
            visiblePhotos
                .slice()
                .reverse()
                .slice(0, 4);


        selectedPhotos.forEach(photo => {

            const button =
                document.createElement("button");

            button.className =
                "gallery-widget-photo";


            const img =
                document.createElement("img");

            img.src =
                photo.src;

            img.alt =
                photo.name;


            button.appendChild(img);


            button.addEventListener(
                "click",
                () => {

                    window.dispatchEvent(
                        new CustomEvent(
                            "gallery:open",
                            {
                                detail: photo
                            }
                        )
                    );

                }
            );


            grid.appendChild(button);

        });


        count.textContent =
            `${visiblePhotos.length} Photos`;

    }


    renderGallery();


    window.addEventListener(
        "gallery:update",
        renderGallery
    );

}


/* =========================================================
   DEVICES
========================================================= */

const devices = [

    {
        id: "macbook",
        icon: "💻",
        name: "MacBook Pro",
        battery: 87,
        status: "Charging"
    },

    {
        id: "airpods",
        icon: "🎧",
        name: "AirPods",
        battery: 64,
        status: "Connected"
    },

    {
        id: "iphone",
        icon: "📱",
        name: "iPhone",
        battery: 42,
        status: "Connected"
    },

    {
        id: "ipad",
        icon: "▣",
        name: "iPad",
        battery: 91,
        status: "Connected"
    }

];


function setupDevices() {

    const container =
        document.getElementById(
            "widget-device-list"
        );


    if (!container) {
        return;
    }


    function renderDevices() {

        container.innerHTML = "";


        devices.forEach(device => {

            const wrapper =
                document.createElement("div");

            wrapper.className =
                "device";


            wrapper.innerHTML = `

                <div class="device-top">

                    <span class="device-icon">
                        ${device.icon}
                    </span>

                    <span class="device-name">
                        ${device.name}
                    </span>

                    <span class="device-percent">
                        ${device.battery}%
                    </span>

                </div>

                <div class="device-status">
                    ${device.status}
                </div>

                <div class="device-bar">

                    <div
                        class="device-bar-fill"
                        style="width:${device.battery}%"
                    ></div>

                </div>

            `;


            container.appendChild(wrapper);

        });

    }


    renderDevices();


    /*
       Petite simulation réaliste :
       les batteries changent très légèrement.
    */

    setInterval(() => {

        devices.forEach(device => {

            if (
                device.status === "Charging"
            ) {

                device.battery =
                    Math.min(
                        100,
                        device.battery + 1
                    );

            } else {

                device.battery =
                    Math.max(
                        1,
                        device.battery -
                        (Math.random() > .85 ? 1 : 0)
                    );

            }

        });


        renderDevices();

    }, 30000);

}


/* =========================================================
   WEATHER
========================================================= */

function setupWeather() {

    const icon =
        document.getElementById(
            "widget-weather-icon"
        );

    const temperature =
        document.getElementById(
            "widget-weather-temperature"
        );

    const description =
        document.getElementById(
            "widget-weather-description"
        );

    const location =
        document.getElementById(
            "widget-weather-location"
        );

    const forecast =
        document.getElementById(
            "widget-weather-forecast"
        );


    if (
        !icon ||
        !temperature ||
        !description ||
        !location ||
        !forecast
    ) {
        return;
    }


    const weather = {

        icon: "☁",

        temperature: "12°",

        description: "Mostly cloudy",

        location: "Brussels",

        forecast: [

            {
                day: "MON",
                icon: "☁",
                temp: "13°"
            },

            {
                day: "TUE",
                icon: "🌧",
                temp: "10°"
            },

            {
                day: "WED",
                icon: "☀",
                temp: "14°"
            },

            {
                day: "THU",
                icon: "☁",
                temp: "12°"
            }

        ]

    };


    icon.textContent =
        weather.icon;

    temperature.textContent =
        weather.temperature;

    description.textContent =
        weather.description;

    location.textContent =
        weather.location;


    forecast.innerHTML = "";


    weather.forecast.forEach(day => {

        const element =
            document.createElement("div");

        element.className =
            "weather-day";


        element.innerHTML = `

            <span>
                ${day.day}
            </span>

            <span class="weather-day-icon">
                ${day.icon}
            </span>

            <span class="weather-day-temp">
                ${day.temp}
            </span>

        `;


        forecast.appendChild(element);

    });

}


/* =========================================================
   WIDGET OPEN BUTTONS
========================================================= */

function setupWidgetOpenButtons() {

    const buttons =
        document.querySelectorAll(
            "[data-widget-open]"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                const app =
                    button.dataset.widgetOpen;


                window.dispatchEvent(
                    new CustomEvent(
                        "widget:open-app",
                        {
                            detail: {
                                app
                            }
                        }
                    )
                );

            }
        );

    });

}


/* =========================================================
   DRAGGING
========================================================= */

function setupWidgetDragging() {

    const widgets =
        document.querySelectorAll(
            ".desktop-widget"
        );


    widgets.forEach(widget => {

        const handle =
            widget.querySelector(
                ".widget-drag-handle"
            );


        if (!handle) {
            return;
        }


        let dragging = false;

        let offsetX = 0;
        let offsetY = 0;


        handle.addEventListener(
            "mousedown",
            event => {

                if (
                    event.target.closest(
                        "button"
                    )
                ) {
                    return;
                }


                dragging = true;


                const rect =
                    widget.getBoundingClientRect();


                offsetX =
                    event.clientX -
                    rect.left;

                offsetY =
                    event.clientY -
                    rect.top;


                widget.style.zIndex =
                    "100";


                event.preventDefault();

            }
        );


        document.addEventListener(
            "mousemove",
            event => {

                if (!dragging) {
                    return;
                }


                const desktop =
                    document.querySelector(
                        ".desktop"
                    );


                if (!desktop) {
                    return;
                }


                const desktopRect =
                    desktop.getBoundingClientRect();


                let x =
                    event.clientX -
                    desktopRect.left -
                    offsetX;


                let y =
                    event.clientY -
                    desktopRect.top -
                    offsetY;


                x =
                    Math.max(
                        0,
                        Math.min(
                            x,
                            desktopRect.width -
                            widget.offsetWidth
                        )
                    );


                y =
                    Math.max(
                        35,
                        Math.min(
                            y,
                            desktopRect.height -
                            widget.offsetHeight
                        )
                    );


                widget.style.left =
                    `${x}px`;

                widget.style.top =
                    `${y}px`;

            }
        );


        document.addEventListener(
            "mouseup",
            () => {

                if (!dragging) {
                    return;
                }


                dragging = false;

                saveWidgetPositions();

            }
        );

    });

}


/* =========================================================
   SAVE POSITIONS
========================================================= */

function saveWidgetPositions() {

    const widgets =
        document.querySelectorAll(
            ".desktop-widget"
        );


    const positions = {};


    widgets.forEach(widget => {

        positions[
            widget.dataset.widget
        ] = {

            x:
                parseInt(
                    widget.style.left ||
                    widget.offsetLeft
                ),

            y:
                parseInt(
                    widget.style.top ||
                    widget.offsetTop
                )

        };

    });


    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(positions)
    );

}


/* =========================================================
   LOAD POSITIONS
========================================================= */

function loadWidgetPositions() {

    let saved = null;


    try {

        saved =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEY
                )
            );

    } catch {
        saved = null;
    }


    const widgets =
        document.querySelectorAll(
            ".desktop-widget"
        );


    widgets.forEach(widget => {

        const id =
            widget.dataset.widget;


        const position =
            saved?.[id] ||
            DEFAULT_POSITIONS[id];


        if (!position) {
            return;
        }


        widget.style.left =
            `${position.x}px`;

        widget.style.top =
            `${position.y}px`;

    });

}