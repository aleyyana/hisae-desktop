import { initWindowManager } from "./system/window-manager.js";
import { initDock } from "./desktop/dock.js";
import { initClock } from "./desktop/clock.js";
import  {initCalendar} from "./apps/calendar.js";
import { initNotes } from "./apps/notes.js";
import { initGallery } from "./apps/gallery.js";
import { initMessages } from "./apps/messages.js";
import { initDiscord } from "./apps/discord.js";
import { initSafari } from "./apps/safari.js";
import { initNetflix } from "./apps/netlfix.js";
import { initAppleMusic } from "./apps/music.js";
import { initCorbeille } from "./apps/corbeille.js";
import { initGames } from "./desktop/games.js";
import { initWidgets } from "./desktop/widgets.js";

document.addEventListener("DOMContentLoaded", () => {

    initWindowManager();
    initDock();
    initClock();
    initCalendar();
    initNotes();
    initGallery();
    initMessages();
    initDiscord();
    initSafari();
    initNetflix();
    initAppleMusic();
    initCorbeille();
    initGames();
    initWidgets();

});