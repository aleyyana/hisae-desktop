import { initWindowManager } from "./system/window-manager.js";
import { initDock } from "./desktop/dock.js";
import { initClock } from "./desktop/clock.js";
import  {initCalendar} from "./apps/calendar.js";

document.addEventListener("DOMContentLoaded", () => {

    initWindowManager();
    initDock();
    initClock();
    initCalendar();

});