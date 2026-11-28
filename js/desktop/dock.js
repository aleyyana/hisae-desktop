import { openWindow } from "../system/window-manager.js";

export function initDock() {

    // DOCK
    const dockButtons = document.querySelectorAll(
        ".dock [data-open]"
    );

    dockButtons.forEach(button => {

        button.addEventListener("click", () => {

            const app = button.dataset.open;

            openWindow(app);

        });

    });


    // DESKTOP ICONS
    const desktopIcons = document.querySelectorAll(
        ".desktop-icons [data-open]"
    );

    desktopIcons.forEach(icon => {

        icon.addEventListener("dblclick", () => {

            const app = icon.dataset.open;

            openWindow(app);

        });

    });

}