let currentDate = new Date();

let selectedDate = null;


/* =========================
   HISAE'S EVENTS
========================= */

const events = [
    {
        id: 1,
        date: "2026-11-06",
        title: "Twitch Stream",
        time: "20:00",
        type: "twitch",
        description: "Evening stream ♡",
        location: "Twitch"
    },
    {
        id: 2,
        date: "2026-11-13",
        title: "YouTube",
        time: "18:00",
        type: "youtube",
        description: "New video.",
        location: "YouTube"
    },
    {
        id: 3,
        date: "2026-11-03",
        title: "Work",
        time: "09:00",
        type: "work",
        description: "Work day.",
        location: "Office"
    }
];


export function initCalendar() {

    const calendar =
        document.getElementById("calendar");

    if (!calendar) return;


    /* =========================
       MONTH NAVIGATION
    ========================= */

    const previousButton =
        document.getElementById("previous-month");

    const nextButton =
        document.getElementById("next-month");


    previousButton?.addEventListener(
        "click",
        () => {

            currentDate.setMonth(
                currentDate.getMonth() - 1
            );

            selectedDate = null;

            closeEventPanel();

            renderCalendar();

        }
    );


    nextButton?.addEventListener(
        "click",
        () => {

            currentDate.setMonth(
                currentDate.getMonth() + 1
            );

            selectedDate = null;

            closeEventPanel();

            renderCalendar();

        }
    );


    /* =========================
       CLOSE EVENT PANEL
    ========================= */

    const closeEventButton =
        document.getElementById(
            "event-panel-close"
        );


    closeEventButton?.addEventListener(
        "click",
        () => {

            closeEventPanel();

        }
    );


    /* =========================
       CLOSE WITH ESC
    ========================= */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape"
            ) {

                closeEventPanel();

            }

        }
    );


    /* =========================
       INITIAL RENDER
    ========================= */

    renderCalendar();

}


/* =========================
   RENDER CALENDAR
========================= */

function renderCalendar() {

    const year =
        currentDate.getFullYear();

    const month =
        currentDate.getMonth();


    const monthTitle =
        document.getElementById(
            "calendar-month"
        );

    const daysContainer =
        document.getElementById(
            "calendar-days"
        );


    if (
        !monthTitle ||
        !daysContainer
    ) {
        return;
    }


    /* =========================
       MONTH TITLE
    ========================= */

    const monthName =
        currentDate.toLocaleString(
            "en-US",
            {
                month: "long"
            }
        );


    monthTitle.textContent =
        `${monthName} ${year}`;


    daysContainer.innerHTML = "";


    /* =========================
       MONTH INFO
    ========================= */

    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();


    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    const today =
        new Date();


    /*
        JS :
        Sunday = 0
        Monday = 1

        On convertit pour que
        la semaine commence lundi.
    */

    let startingDay =
        firstDay - 1;


    if (startingDay < 0) {
        startingDay = 6;
    }


    /* =========================
       EMPTY DAYS
    ========================= */

    for (
        let i = 0;
        i < startingDay;
        i++
    ) {

        const emptyDay =
            document.createElement("div");


        emptyDay.classList.add(
            "calendar-empty"
        );


        daysContainer.appendChild(
            emptyDay
        );

    }


    /* =========================
       DAYS
    ========================= */

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const dayElement =
            document.createElement("div");


        dayElement.classList.add(
            "calendar-day"
        );


        /* =========================
           DATE
        ========================= */

        const dateNumber =
            document.createElement("div");


        dateNumber.classList.add(
            "calendar-day-number"
        );


        dateNumber.textContent =
            day;


        dayElement.appendChild(
            dateNumber
        );


        /* =========================
           TODAY
        ========================= */

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            dayElement.classList.add(
                "today"
            );

        }


        /* =========================
           SELECTED
        ========================= */

        if (
            selectedDate &&
            day === selectedDate.day &&
            month === selectedDate.month &&
            year === selectedDate.year
        ) {

            dayElement.classList.add(
                "selected"
            );

        }


        /* =========================
           DATE STRING
        ========================= */

        const dateString =
            formatDate(
                year,
                month,
                day
            );


        /* =========================
           EVENTS
        ========================= */

        const dayEvents =
            events.filter(
                event =>
                    event.date === dateString
            );


        if (dayEvents.length > 0) {

            dayElement.classList.add(
                "has-event"
            );


            const eventsContainer =
                document.createElement("div");


            eventsContainer.classList.add(
                "calendar-day-events"
            );


            dayEvents.forEach(
                event => {

                    const eventElement =
                        createEventElement(
                            event,
                            dateString
                        );


                    eventsContainer.appendChild(
                        eventElement
                    );

                }
            );


            dayElement.appendChild(
                eventsContainer
            );

        }


        /* =========================
           DAY CLICK
        ========================= */

        dayElement.addEventListener(
            "click",
            () => {

                selectedDate = {
                    day,
                    month,
                    year
                };


                renderCalendar();

            }
        );


        daysContainer.appendChild(
            dayElement
        );

    }


    /* =========================
       NEXT MONTH CELLS
    ========================= */

    const totalCells =
        daysContainer.children.length;


    const remainingCells =
        42 - totalCells;


    for (
        let i = 1;
        i <= remainingCells;
        i++
    ) {

        const emptyDay =
            document.createElement("div");


        emptyDay.classList.add(
            "calendar-empty"
        );


        daysContainer.appendChild(
            emptyDay
        );

    }

}


/* =========================
   CREATE EVENT ELEMENT
========================= */

function createEventElement(
    event,
    dateString
) {

    const element =
        document.createElement("button");


    element.type = "button";


    element.classList.add(
        "calendar-event"
    );


    element.classList.add(
        event.type
    );


    element.innerHTML = `

        <span class="event-time">
            ${escapeHTML(event.time)}
        </span>

        <span class="event-title">
            ${escapeHTML(event.title)}
        </span>

    `;


    /* =========================
       EVENT CLICK
    ========================= */

    element.addEventListener(
        "click",
        (clickEvent) => {

            /*
                Empêche le clic de
                sélectionner aussi
                la journée.
            */

            clickEvent.stopPropagation();


            openEventPanel(
                event,
                dateString
            );

        }
    );


    return element;

}


/* =========================
   OPEN EVENT PANEL
========================= */

function openEventPanel(
    event,
    dateString
) {

    const panel =
        document.getElementById(
            "event-panel"
        );


    if (!panel) return;


    const title =
        document.getElementById(
            "event-panel-title"
        );


    const type =
        document.getElementById(
            "event-panel-type"
        );


    const date =
        document.getElementById(
            "event-panel-date"
        );


    const time =
        document.getElementById(
            "event-panel-time"
        );


    const description =
        document.getElementById(
            "event-panel-description"
        );


    const location =
        document.getElementById(
            "event-panel-location"
        );


    /* =========================
       TITLE
    ========================= */

    if (title) {

        title.textContent =
            event.title;

    }


    /* =========================
       TYPE
    ========================= */

    if (type) {

        type.textContent =
            event.type.toUpperCase();

    }


    /* =========================
       DATE
    ========================= */

    if (date) {

        const eventDate =
            new Date(
                `${dateString}T12:00:00`
            );


        date.textContent =
            eventDate.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric"
                }
            );

    }


    /* =========================
       TIME
    ========================= */

    if (time) {

        time.textContent =
            event.time || "All day";

    }


    /* =========================
       DESCRIPTION
    ========================= */

    if (description) {

        description.textContent =
            event.description || "";

    }


    /* =========================
       LOCATION
    ========================= */

    if (location) {

        location.textContent =
            event.location
                ? `♡ ${event.location}`
                : "";

    }


    /* =========================
       EVENT TYPE
    ========================= */

    panel.classList.remove(
        "twitch",
        "youtube",
        "work",
        "personal"
    );


    panel.classList.add(
        event.type
    );


    /* =========================
       OPEN
    ========================= */

    panel.classList.add(
        "open"
    );

}


/* =========================
   CLOSE EVENT PANEL
========================= */

function closeEventPanel() {

    const panel =
        document.getElementById(
            "event-panel"
        );


    panel?.classList.remove(
        "open"
    );

}


/* =========================
   DATE FORMAT
========================= */

function formatDate(
    year,
    month,
    day
) {

    const formattedMonth =
        String(month + 1)
            .padStart(2, "0");


    const formattedDay =
        String(day)
            .padStart(2, "0");


    return `${year}-${formattedMonth}-${formattedDay}`;

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");


    div.textContent =
        text;


    return div.innerHTML;

}