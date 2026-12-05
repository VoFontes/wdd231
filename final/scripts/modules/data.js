// FETCH RESOURCES FROM JSON FILE

export async function fetchResources() {

    try {

        const response = await fetch("data/resources.json");

        if (!response.ok) {
            throw new Error("Unable to load resources.");
        }

        const resources = await response.json();

        return resources;

    } catch (error) {

        console.error("Error fetching resources:", error);

        throw error;

    }

}