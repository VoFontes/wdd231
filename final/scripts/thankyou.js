// SELECT HTML ELEMENT
const submissionDetails = document.querySelector("#submission-details");

// GET FORM DATA FROM URL
const params = new URLSearchParams(window.location.search);

// DISPLAY SUBMISSION
const fields = [
    ["Name", "name"],
    ["Email", "email"],
    ["Resource", "resource"],
    ["Website", "url"],
    ["Category", "category"],
    ["Description", "description"]
];

const list = document.createElement("dl");

fields.forEach(([label, key]) => {

    const value = params.get(key);

    if (value) {

        const term = document.createElement("dt");
        term.textContent = label;

        const description = document.createElement("dd");
        description.textContent = value;

        list.appendChild(term);
        list.appendChild(description);

    }

});

if (list.children.length > 0) {

    submissionDetails.replaceChildren(list);

} else {

    submissionDetails.textContent =
        "No submission information was found.";

}