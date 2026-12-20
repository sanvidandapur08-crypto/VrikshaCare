
document.addEventListener("DOMContentLoaded", () => {

    const plantImage = document.getElementById("plantImage");
    const imagePreview = document.getElementById("imagePreview");
    const clearButton = document.getElementById("clearPhoto");
    const analyseButton = document.getElementById("analyseButton");
    const loadingMessage = document.getElementById("loadingMessage");
    const analysisResult = document.getElementById("analysisResult");
    const resultMessage = document.getElementById("resultMessage");
    const plantResults = document.getElementById("plantResults");
    const plantCareResult = document.createElement("div");
plantCareResult.id = "plantCareResult";
analysisResult.appendChild(plantCareResult);

    let selectedFile = null;

    // Select and preview photograph
    plantImage.addEventListener("change", () => {

        const file = plantImage.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select a JPG, PNG or WEBP image.");
            plantImage.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Please select an image smaller than 5 MB.");
            plantImage.value = "";
            return;
        }

        selectedFile = file;

        const reader = new FileReader();

        reader.onload = (event) => {

            imagePreview.replaceChildren();

            const image = document.createElement("img");
            image.src = event.target.result;
            image.alt = "Selected plant photograph";

            imagePreview.appendChild(image);

            analyseButton.disabled = false;
            clearButton.hidden = false;

            analysisResult.hidden = true;
            plantResults.replaceChildren();
        };

        reader.readAsDataURL(file);
    });

    // Remove selected photograph
    clearButton.addEventListener("click", () => {

        selectedFile = null;
        plantImage.value = "";

        imagePreview.replaceChildren();

        const icon = document.createElement("span");
        icon.textContent = "🌿";

        const heading = document.createElement("h3");
        heading.textContent = "Upload Your Plant Photo";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Choose a clear photograph of your plant.";

        imagePreview.append(icon, heading, paragraph);

        analyseButton.disabled = true;
        clearButton.hidden = true;

        analysisResult.hidden = true;
        plantResults.replaceChildren();
    });

    // Identify plant
    analyseButton.addEventListener("click", async () => {

        if (!selectedFile) {
            alert("Please select a plant photograph first.");
            return;
        }

        const formData = new FormData();
        formData.append("plantImage", selectedFile);

        analyseButton.disabled = true;
        loadingMessage.hidden = false;
        analysisResult.hidden = true;
        plantResults.replaceChildren();

        try {

            const response = await fetch("/api/plants/analyse", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Identification failed.");
            }

            analysisResult.hidden = false;

            if (!data.identified || !data.plants?.length) {
                resultMessage.textContent =
                    data.message || "No confident identification found.";

                return;
            }

            resultMessage.textContent =
                "Here are the possible plant matches:";

            data.plants.forEach((plant, index) => {

                const card = document.createElement("div");
                card.className = "scanner-result-card";

                const heading = document.createElement("h3");
                heading.textContent =
                    `${index + 1}. ${plant.scientificName}`;

                const common = document.createElement("p");
                common.textContent =
                    "Common names: " +
                    (plant.commonNames?.length
                        ? plant.commonNames.join(", ")
                        : "Not available");

                const family = document.createElement("p");
                family.textContent = "Family: " + plant.family;

                const confidence = document.createElement("p");
                confidence.textContent =
                    "Identification confidence estimate: " +
                    plant.confidence + "%";

                card.append(heading, common, family, confidence);
                plantResults.appendChild(card);
            });
            // Display care guide for the strongest plant match
plantCareResult.replaceChildren();

if (typeof window.renderPlantCare === "function") {
    window.renderPlantCare(
        data.plants[0].scientificName,
        plantCareResult
    );
}

        } catch (error) {

            analysisResult.hidden = false;
            resultMessage.textContent = error.message;

        } finally {

            loadingMessage.hidden = true;
            analyseButton.disabled = !selectedFile;

        }

    });

});
