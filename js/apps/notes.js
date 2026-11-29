let notes = [

    {
        id: 1,

        title: "Content ideas",

        text: `— December vlog
— Room makeover
— What I eat in a week
— Late night gaming stream
— Winter makeup routine
— Q&A with chat`

    },

    {
        id: 2,

        title: "Video schedule",

        text: `December

01 · Brand meeting
03 · Photo shoot
05 · Twitch stream
08 · December vlog
12 · Day off
15 · Sponsored content
18 · Christmas vlog`

    },

    {
        id: 3,

        title: "Stream ideas",

        text: `Just Chatting

♡ reacting to old photos
♡ tier list
♡ answering uncomfortable questions

Gaming

♡ horror game night
♡ cozy games
♡ viewer games`

    },

    {
        id: 4,

        title: "PR packages",

        text: `♡ COSRX
♡ Aespa Beauty
♡ Gentle Monster
♡ Rom&nd
♡ Sony

Need to film unboxing before Friday.`

    },

    {
        id: 5,

        title: "December shooting",

        text: `Studio: Shibuya

15:30 arrival
16:00 makeup
17:00 shooting

Outfits:
01 · black cherry
02 · soft pink
03 · casual winter

Bring:
camera
SD cards
hair products`

    },

    {
        id: 6,

        title: "Things to buy",

        text: `☐ new SD card
☐ phone charger
☐ lip tint
☐ candles
☐ cat food
☐ new headphones`

    },

    {
        id: 7,

        title: "Personal",

        text: `Remember to take a day off.

No filming.
No editing.
No answering emails.

Just rest.`

    }

];


let currentNoteId = null;


/* ========================================
   INIT
======================================== */

export function initNotes() {

    renderNotes();

    if (notes.length > 0) {

        selectNote(
            notes[0].id
        );

    }

}


/* ========================================
   SELECT NOTE
======================================== */

function selectNote(id) {

    const note =
        notes.find(
            note =>
                note.id === id
        );


    if (!note) return;


    currentNoteId =
        id;


    const title =
        document.getElementById(
            "note-title"
        );


    const text =
        document.getElementById(
            "note-text"
        );


    if (!title || !text) return;


    title.value =
        note.title;


    text.value =
        note.text;


    renderNotes();

}


/* ========================================
   RENDER NOTES
======================================== */

function renderNotes() {

    const list =
        document.getElementById(
            "notes-list"
        );


    if (!list) return;


    list.innerHTML = "";


    notes.forEach(note => {

        const button =
            document.createElement(
                "button"
            );


        button.className =
            "note-list-item";


        if (
            note.id === currentNoteId
        ) {

            button.classList.add(
                "active"
            );

        }


        button.innerHTML = `

            <span class="note-list-title">
                ${escapeHTML(
                    note.title
                )}
            </span>

            <span class="note-list-preview">
                ${escapeHTML(
                    note.text
                        .replace(/\n/g, " ")
                )}
            </span>

        `;


        button.addEventListener(
            "click",
            () => {

                selectNote(
                    note.id
                );

            }
        );


        list.appendChild(
            button
        );

    });

}


/* ========================================
   ESCAPE HTML
======================================== */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}