import { initWindowManager } from "./system/window-manager.js";
import { initDock } from "./desktop/dock.js";
import { initClock } from "./desktop/clock.js";
import  {initCalendar} from "./apps/calendar.js";
import { initNotes } from "./apps/notes.js";
import { initGallery } from "./apps/gallery.js";
import { initMessages } from "./apps/messages.js";

document.addEventListener("DOMContentLoaded", () => {

    initWindowManager();
    initDock();
    initClock();
    initCalendar();
    initNotes();
    initGallery();
    initMessages();

});