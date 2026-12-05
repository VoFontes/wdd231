// ==========================================
// SELECT HTML ELEMENTS
// ==========================================

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");


// ==========================================
// CURRENT YEAR
// ==========================================

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ==========================================
// LAST MODIFIED DATE
// ==========================================

if (lastModified) {

    const modificationDate = new Date(document.lastModified);

    lastModified.textContent =
        `Last Modification: ${modificationDate.toLocaleString("en-US", {
            dateStyle: "long",
            timeStyle: "short"
        })}`;

}


// ==========================================
// RESPONSIVE NAVIGATION
// ==========================================

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MENU WHEN A LINK IS CLICKED

    const navigationLinks = document.querySelectorAll("#navigation a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";

        });

    });

}