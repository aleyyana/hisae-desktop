const games = {

    lol: {
        name: "League of Legends",
        status: "Riot Client",
        icon: "https://api.iconify.design/simple-icons:leagueoflegends.svg"
    },

    valorant: {
        name: "VALORANT",
        status: "Riot Client",
        icon: "https://api.iconify.design/simple-icons:valorant.svg"
    },

    sims: {
        name: "The Sims 4",
        status: "EA App",
        icon: "https://api.iconify.design/simple-icons:thesims.svg"
    },

    stardew: {
        name: "Stardew Valley",
        status: "Steam",
        icon: "https://api.iconify.design/simple-icons:stardewvalley.svg"
    },

    minecraft: {
        name: "Minecraft",
        status: "Minecraft Launcher",
        icon: "https://api.iconify.design/simple-icons:minecraft.svg"
    },

    genshin: {
        name: "Genshin Impact",
        status: "HoYoverse Launcher",
        icon: "https://api.iconify.design/simple-icons:genshinimpact.svg"
    },

    osu: {
        name: "osu!",
        status: "osu! launcher",
        icon: "https://api.iconify.design/simple-icons:osu.svg"
    },

    steam: {
        name: "Steam",
        status: "Steam Client",
        icon: "https://api.iconify.design/simple-icons:steam.svg"
    }

};


export function initGames() {

    const gameButtons =
        document.querySelectorAll(".desktop-game");

    const launcher =
        document.getElementById("game-launcher");

    const launcherTitle =
        document.getElementById("launcher-title");

    const launcherName =
        document.getElementById("launcher-game-name");

    const launcherIcon =
        document.getElementById("launcher-icon");

    const launcherStatus =
        document.getElementById("launcher-status");

    const launcherPlay =
        document.getElementById("launcher-play");

    const progressBar =
        document.getElementById("launcher-progress-bar");

    const closeButton =
        document.getElementById("launcher-close");


    let currentGame = null;
    let loadingInterval = null;


    function openLauncher(gameId) {

        const game = games[gameId];

        if (!game) return;

        currentGame = game;

        launcherTitle.textContent = game.name;
        launcherName.textContent = game.name;
        launcherIcon.src = game.icon;

        launcherStatus.textContent =
            `${game.status} • Ready to launch`;

        launcherPlay.textContent = "PLAY";

        progressBar.style.width = "0%";

        launcher.classList.add("visible");
    }


    function closeLauncher() {

        clearInterval(loadingInterval);

        launcher.classList.remove("visible");

        progressBar.style.width = "0%";
    }


    function launchGame() {

        if (!currentGame) return;

        clearInterval(loadingInterval);

        let progress = 0;

        launcherPlay.disabled = true;

        launcherPlay.textContent = "LAUNCHING...";

        launcherStatus.textContent =
            `Starting ${currentGame.status}...`;

        loadingInterval = setInterval(() => {

            progress += 10;

            progressBar.style.width =
                `${progress}%`;

            if (progress >= 100) {

                clearInterval(loadingInterval);

                launcherStatus.textContent =
                    `${currentGame.name} is running.`;

                launcherPlay.disabled = false;

                launcherPlay.textContent = "OPEN";

            }

        }, 120);

    }


    gameButtons.forEach(button => {

        button.addEventListener("dblclick", () => {

            gameButtons.forEach(item =>
                item.classList.remove("selected")
            );

            button.classList.add("selected");

            openLauncher(button.dataset.game);

        });


        button.addEventListener("click", () => {

            gameButtons.forEach(item =>
                item.classList.remove("selected")
            );

            button.classList.add("selected");

        });

    });


    closeButton?.addEventListener(
        "click",
        closeLauncher
    );


    launcherPlay?.addEventListener(
        "click",
        launchGame
    );


    launcher?.addEventListener("click", event => {

        if (event.target === launcher) {
            closeLauncher();
        }

    });


    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            launcher.classList.contains("visible")
        ) {
            closeLauncher();
        }

    });

}