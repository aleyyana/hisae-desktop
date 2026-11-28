export function initNotes() {

    const title =
        document.getElementById(
            "note-title"
        );


    const text =
        document.getElementById(
            "note-text"
        );


    if (!title || !text) return;


    /* Load saved note */

    title.value =
        localStorage.getItem(
            "hisae-note-title"
        ) || "";


    text.value =
        localStorage.getItem(
            "hisae-note-text"
        ) || "";


    /* Save */

    title.addEventListener(
        "input",
        saveNotes
    );


    text.addEventListener(
        "input",
        saveNotes
    );

}



/* =========================================================
   SAVE
========================================================= */

function saveNotes() {

    const title =
        document.getElementById(
            "note-title"
        );


    const text =
        document.getElementById(
            "note-text"
        );


    localStorage.setItem(
        "hisae-note-title",
        title.value
    );


    localStorage.setItem(
        "hisae-note-text",
        text.value
    );

}