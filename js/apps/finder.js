export function initFinder() {

    const finder =
        document.getElementById(
            "finder"
        );


    if (!finder) return;


    const folders =
        finder.querySelectorAll(
            ".folder"
        );


    folders.forEach(folder => {

        folder.addEventListener(
            "dblclick",
            () => {

                const name =
                    folder.textContent.trim();


                console.log(
                    `Opening ${name}`
                );

            }
        );

    });

}