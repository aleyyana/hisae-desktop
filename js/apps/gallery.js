export function initGallery() {

    const gallery =
        document.getElementById(
            "gallery"
        );


    if (!gallery) return;


    const items =
        gallery.querySelectorAll(
            ".gallery-placeholder"
        );


    items.forEach(item => {

        item.addEventListener(
            "click",
            () => {

                items.forEach(
                    element => {

                        element.classList.remove(
                            "selected"
                        );

                    }
                );


                item.classList.add(
                    "selected"
                );

            }
        );

    });

}