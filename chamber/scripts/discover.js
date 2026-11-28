// IMPORT DISCOVER DATA
import { discoverPlaces } from "../data/discover.mjs";


// SELECT HTML ELEMENTS
const discoverContainer = document.querySelector("#discover-container");
const visitMessage = document.querySelector("#visit-message");


// GENERATE DISCOVER CARDS
function displayDiscoverPlaces(places) {

    if (!discoverContainer) return;

    discoverContainer.innerHTML = "";

    places.forEach((place, index) => {

        // CREATE CARD
        const card = document.createElement("article");
        card.classList.add("discover-card", `card-${index + 1}`);

        // CREATE TITLE
        const title = document.createElement("h2");
        title.textContent = place.name;

        // CREATE FIGURE
        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = place.image;
        image.alt = place.name;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        // CREATE ADDRESS
        const address = document.createElement("address");
        address.textContent = place.address;

        // CREATE DESCRIPTION
        const description = document.createElement("p");
        description.textContent = place.description;

        // CREATE LEARN MORE BUTTON
        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.type = "button";

        button.addEventListener("click", () => {

            const searchQuery = encodeURIComponent(
                `${place.name}, ${place.address}`
            );

            window.open(
                `https://www.google.com/maps/search/?api=1&query=${searchQuery}`,
                "_blank",
                "noopener,noreferrer"
            );

        });

        // ADD ELEMENTS TO CARD
        card.append(
            title,
            figure,
            address,
            description,
            button
        );

        // ADD CARD TO CONTAINER
        discoverContainer.appendChild(card);

    });

}


// VISITOR MESSAGE USING LOCAL STORAGE
function displayVisitMessage() {

    if (!visitMessage) return;

    const currentVisit = Date.now();
    const lastVisit = localStorage.getItem("lastDiscoverVisit");

    if (!lastVisit) {

        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";

    } else {

        const timeDifference = currentVisit - Number(lastVisit);

        const oneDay = 24 * 60 * 60 * 1000;

        if (timeDifference < oneDay && timeDifference >= 0) {

            visitMessage.textContent =
                "Back so soon! Awesome!";

        } else {

            const daysDifference = Math.floor(
                timeDifference / oneDay
            );

            const dayText = daysDifference === 1 ? "day" : "days";

            visitMessage.textContent =
                `You last visited ${daysDifference} ${dayText} ago.`;

        }

    }

    // STORE CURRENT VISIT
    localStorage.setItem("lastDiscoverVisit", currentVisit);

}


// MOBILE NAVIGATION
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


// FOOTER INFORMATION
const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}


// INITIALIZE PAGE
displayDiscoverPlaces(discoverPlaces);
displayVisitMessage();