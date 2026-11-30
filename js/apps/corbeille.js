const trashFiles = [
    {
        id: 1,
        name: "old-carrd-v2.html",
        location: "Desktop",
        date: "Nov 28, 2026",
        size: "18 KB",
        kind: "HTML Document",
        icon: "🌐"
    },
    {
        id: 2,
        name: "IMG_4821.JPG",
        location: "Pictures",
        date: "Nov 26, 2026",
        size: "3.2 MB",
        kind: "JPEG Image",
        icon: "🖼️"
    },
    {
        id: 3,
        name: "untitled-note.txt",
        location: "Documents",
        date: "Nov 24, 2026",
        size: "4 KB",
        kind: "Text Document",
        icon: "📄"
    },
    {
        id: 4,
        name: "playlist-final-final-2.m3u",
        location: "Music",
        date: "Nov 21, 2026",
        size: "2 KB",
        kind: "Playlist",
        icon: "🎵"
    },
    {
        id: 5,
        name: "old-profile-picture.png",
        location: "Pictures",
        date: "Nov 19, 2026",
        size: "1.8 MB",
        kind: "PNG Image",
        icon: "🖼️"
    },
    {
        id: 6,
        name: "thoughts.docx",
        location: "Documents",
        date: "Nov 16, 2026",
        size: "27 KB",
        kind: "Microsoft Word Document",
        icon: "📝"
    },
    {
        id: 7,
        name: "mother-message.txt",
        location: "Downloads",
        date: "Nov 12, 2026",
        size: "1 KB",
        kind: "Text Document",
        icon: "💬"
    },
    {
        id: 8,
        name: "IMG_3902.HEIC",
        location: "Pictures",
        date: "Nov 08, 2026",
        size: "4.7 MB",
        kind: "HEIC Image",
        icon: "📷"
    }
];

let selectedFile = null;

export function initCorbeille() {

    renderTrash();
    setupToolbar();
    setupPreview();
    setupKeyboard();
}


/* =========================================================
   RENDER
   ========================================================= */

function renderTrash() {

    const list =
        document.getElementById("trash-file-list");

    const count =
        document.getElementById("trash-count");

    const status =
        document.getElementById("trash-status");

    if (!list) return;

    list.innerHTML = "";

    const countText =
        `${trashFiles.length} ${
            trashFiles.length === 1
                ? "item"
                : "items"
        }`;

    if (count) {
        count.textContent = countText;
    }

    if (status) {
        status.textContent = countText;
    }

    if (trashFiles.length === 0) {

        list.innerHTML = `
            <div class="trash-empty-state">

                <div class="trash-empty-state-icon">
                    🗑️
                </div>

                <strong>
                    Trash is Empty
                </strong>

                <span>
                    Nothing to see here ♡
                </span>

            </div>
        `;

        return;
    }

    trashFiles.forEach(file => {

        const element =
            document.createElement("div");

        element.className = "trash-file";

        element.dataset.id = file.id;

        element.innerHTML = `

            <div class="trash-file-name">

                <div class="trash-file-icon">
                    ${file.icon}
                </div>

                <div class="trash-file-text">

                    <span class="trash-file-title">
                        ${escapeHTML(file.name)}
                    </span>

                    <span class="trash-file-location">
                        ${escapeHTML(file.location)}
                    </span>

                </div>

            </div>

            <span class="trash-file-date">
                ${escapeHTML(file.date)}
            </span>

            <span class="trash-file-size">
                ${escapeHTML(file.size)}
            </span>

            <span class="trash-file-kind">
                ${escapeHTML(file.kind)}
            </span>
        `;

        element.addEventListener(
            "dblclick",
            () => openPreview(file)
        );

        element.addEventListener(
            "click",
            () => selectFile(element, file)
        );

        list.appendChild(element);
    });
}


/* =========================================================
   SELECTION
   ========================================================= */

function selectFile(element, file) {

    document
        .querySelectorAll(".trash-file")
        .forEach(item => {
            item.classList.remove("selected");
        });

    element.classList.add("selected");

    selectedFile = file;
}


/* =========================================================
   PREVIEW
   ========================================================= */

function setupPreview() {

    const close =
        document.getElementById("trash-preview-close");

    const restore =
        document.getElementById("trash-restore");

    const deleteButton =
        document.getElementById("trash-delete");

    close?.addEventListener(
        "click",
        closePreview
    );

    restore?.addEventListener(
        "click",
        restoreSelectedFile
    );

    deleteButton?.addEventListener(
        "click",
        permanentlyDeleteSelectedFile
    );
}


function openPreview(file) {

    selectedFile = file;

    const preview =
        document.getElementById("trash-preview");

    const icon =
        document.getElementById("trash-preview-icon");

    const name =
        document.getElementById("trash-preview-name");

    const kind =
        document.getElementById("trash-preview-kind");

    const date =
        document.getElementById("trash-preview-date");

    const size =
        document.getElementById("trash-preview-size");

    if (icon) {
        icon.textContent = file.icon;
    }

    if (name) {
        name.textContent = file.name;
    }

    if (kind) {
        kind.textContent = file.kind;
    }

    if (date) {
        date.textContent = file.date;
    }

    if (size) {
        size.textContent = file.size;
    }

    preview?.classList.add("open");
}


function closePreview() {

    document
        .getElementById("trash-preview")
        ?.classList.remove("open");
}


/* =========================================================
   RESTORE
   ========================================================= */

function restoreSelectedFile() {

    if (!selectedFile) return;

    const index =
        trashFiles.findIndex(
            file => file.id === selectedFile.id
        );

    if (index === -1) return;

    trashFiles.splice(index, 1);

    selectedFile = null;

    closePreview();
    renderTrash();
}


/* =========================================================
   PERMANENT DELETE
   ========================================================= */

function permanentlyDeleteSelectedFile() {

    if (!selectedFile) return;

    const index =
        trashFiles.findIndex(
            file => file.id === selectedFile.id
        );

    if (index === -1) return;

    trashFiles.splice(index, 1);

    selectedFile = null;

    closePreview();
    renderTrash();
}


/* =========================================================
   EMPTY TRASH
   ========================================================= */

function setupToolbar() {

    const emptyButton =
        document.getElementById("trash-empty");

    const cancel =
        document.getElementById("trash-cancel-empty");

    const confirm =
        document.getElementById("trash-confirm-empty");

    emptyButton?.addEventListener(
        "click",
        () => {

            if (trashFiles.length === 0) return;

            document
                .getElementById("trash-confirm")
                ?.classList.add("open");
        }
    );

    cancel?.addEventListener(
        "click",
        closeEmptyConfirmation
    );

    confirm?.addEventListener(
        "click",
        emptyTrash
    );
}


function emptyTrash() {

    trashFiles.length = 0;

    selectedFile = null;

    closeEmptyConfirmation();
    closePreview();

    renderTrash();
}


function closeEmptyConfirmation() {

    document
        .getElementById("trash-confirm")
        ?.classList.remove("open");
}


/* =========================================================
   KEYBOARD
   ========================================================= */

function setupKeyboard() {

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closePreview();
                closeEmptyConfirmation();
            }

            if (
                event.key === "Delete" &&
                selectedFile
            ) {
                permanentlyDeleteSelectedFile();
            }
        }
    );
}


/* =========================================================
   HELPERS
   ========================================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}