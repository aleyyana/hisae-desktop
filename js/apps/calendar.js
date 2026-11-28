let currentDate = new Date();

let selectedDate = null;


/* =========================
   HISAE'S EVENTS
========================= */

const events = [

    {
        date: "2026-11-28",
        title: "Twitch stream",
        time: "20:00 — 22:30",
        type: "stream",
        description: "Just Chatting + gaming",
        location: "Twitch · @hisaekitagawa"
    },

    {
        date: "2026-11-29",
        title: "YouTube video",
        time: "14:00",
        type: "youtube",
        description: "New weekly vlog",
        location: "YouTube"
    },

    {
        date: "2026-12-01",
        title: "Brand meeting",
        time: "11:00",
        type: "work",
        description: "Campaign planning meeting",
        location: "Online"
    },

    {
        date: "2026-12-03",
        title: "Photo shoot",
        time: "15:30",
        type: "work",
        description: "New campaign photoshoot",
        location: "Tokyo Studio"
    },

    {
        date: "2026-12-05",
        title: "Twitch stream",
        time: "21:00 — 23:00",
        type: "stream",
        description: "Late night stream ♡",
        location: "Twitch · @hisaekitagawa"
    },

    {
        date: "2026-12-08",
        title: "Upload video",
        time: "18:00",
        type: "youtube",
        description: "December vlog",
        location: "YouTube"
    },

    {
        date: "2026-12-12",
        title: "Day off ♡",
        time: "",
        type: "personal",
        description: "No work today.",
        location: "Home"
    }

];


export function initCalendar() {

    const calendar =
        document.getElementById("calendar");

    if (!calendar) return;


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

            renderCalendar();

        }
    );


    nextButton?.addEventListener(
        "click",
        () => {

            currentDate.setMonth(
                currentDate.getMonth() + 1
            );

            renderCalendar();

        }
    );

    const closeEventPanel =
    document.getElementById(
        "event-panel-close"
    );


closeEventPanel?.addEventListener(
    "click",
    () => {

        const panel =
            document.getElementById(
                "event-panel"
            );

        panel?.classList.remove(
            "open"
        );

    }
);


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


    if (!monthTitle || !daysContainer) {
        return;
    }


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


    /* =========================
       EMPTY DAYS
    ========================= */

    for (
        let i = 0;
        i < firstDay;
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
            document.createElement("button");


        dayElement.classList.add(
            "calendar-day"
        );


        dayElement.textContent =
            day;


        /* TODAY */

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            dayElement.classList.add(
                "today"
            );

        }


        /* SELECTED */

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


        /* EVENTS */

        const dateString =
            formatDate(
                year,
                month,
                day
            );


        const dayEvents =
            events.filter(
                event =>
                    event.date === dateString
            );


        if (dayEvents.length > 0) {

            dayElement.classList.add(
                "has-event"
            );


            const eventDot =
                document.createElement(
                    "span"
                );


            eventDot.classList.add(
                "event-dot"
            );


            dayElement.appendChild(
                eventDot
            );

        }


        /* CLICK */

        dayElement.addEventListener(
            "click",
            () => {

                selectedDate = {
                    day,
                    month,
                    year
                };


                renderCalendar();


                showEvents(
                    dateString
                );

            }
        );


        daysContainer.appendChild(
            dayElement
        );

    }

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
   SHOW EVENTS
========================= */

function showEvents(dateString) {

    const eventContainer =
        document.getElementById(
            "calendar-events"
        );


    if (!eventContainer) return;


    const dayEvents =
        events.filter(
            event =>
                event.date === dateString
        );


    eventContainer.innerHTML = "";


    if (dayEvents.length === 0) {

        eventContainer.innerHTML = `
            <div class="no-events">
                Nothing planned ♡
            </div>
        `;

        return;

    }


dayEvents.forEach(event => {

    const element =
        document.createElement("button");


    element.classList.add(
        "calendar-event",
        event.type
    );


    element.innerHTML = `

        <div class="event-time">
            ${event.time}
        </div>

        <div class="event-title">
            ${event.title}
        </div>

    `;


    element.addEventListener(
        "click",
        () => {

            openEventPanel(
                event,
                dateString
            );

        }
    );


    eventContainer.appendChild(
        element
    );

});

}

function openEventPanel(
    event,
    dateString
) {

    const panel =
        document.getElementById(
            "event-panel"
        );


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


    if (!panel) return;


    title.textContent =
        event.title;


    type.textContent =
        event.type.toUpperCase();


    time.textContent =
        event.time || "All day";


    description.textContent =
        event.description;


    location.textContent =
        `♡ ${event.location}`;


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


    panel.classList.add("open");

}