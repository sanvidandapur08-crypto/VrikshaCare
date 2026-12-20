
document.addEventListener("DOMContentLoaded", () => {
    const growthForm = document.getElementById("growthForm");
    const growthRecords = document.getElementById("growthRecords");
    const growthMessage = document.getElementById("growthMessage");

    function showMessage(message, success) {
        growthMessage.textContent = message;
        growthMessage.style.color = success ? "green" : "red";
    }

    async function loadPlants() {
        try {
            const response = await fetch("/api/growth/my-plants");
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to load plants.");
            }

            growthRecords.innerHTML = "";

            if (data.plants.length === 0) {
                growthRecords.innerHTML = `
                    <div class="growth-empty">
                        <div class="growth-empty-icon">🌱</div>
                        <h3>Your journey starts here!</h3>
                        <p>Add your first plant to begin recording its growth.</p>
                    </div>
                `;
                return;
            }

            data.plants.forEach(plant => {
                const card = document.createElement("div");
                card.className = "growth-tip-card";

                const name = document.createElement("h3");
                name.textContent = "🌿 " + plant.plantName;

                const date = document.createElement("p");
                date.textContent = "Planting Date: " +
                    new Date(plant.plantDate).toLocaleDateString();

                const notes = document.createElement("p");
                notes.textContent = "Initial Observation: " +
                    (plant.notes || "No initial observation.");

                // Plant photograph
                const photoTitle = document.createElement("h4");
                photoTitle.textContent = "📸 Plant Photograph";

                const photoArea = document.createElement("div");
                photoArea.className = "plant-photo-area";

                if (plant.plantPhoto && plant.plantPhoto.contentType) {
                    const image = document.createElement("img");
                    image.src = `/api/growth/${plant._id}/photo`;
                    image.alt = plant.plantName + " photograph";
                    image.className = "plant-photo";
                    photoArea.appendChild(image);
                } else {
                    const placeholder = document.createElement("p");
                    placeholder.textContent = "🌱 No photograph uploaded yet.";
                    photoArea.appendChild(placeholder);
                }

                // Photo upload form
                const photoForm = document.createElement("form");
                photoForm.className = "photo-upload-form";

                const photoInput = document.createElement("input");
                photoInput.type = "file";
                photoInput.name = "plantPhoto";
                photoInput.accept = "image/jpeg,image/png,image/webp";
                photoInput.required = true;

                const photoButton = document.createElement("button");
                photoButton.type = "submit";
                photoButton.className = "growth-button";
                photoButton.textContent = "📷 Upload Photograph";

                const photoMessage = document.createElement("p");

                photoForm.append(
                    photoInput,
                    photoButton,
                    photoMessage
                );

                photoForm.addEventListener("submit", async event => {
                    event.preventDefault();

                    const file = photoInput.files[0];

                    if (!file) {
                        photoMessage.textContent = "Please select a photograph.";
                        return;
                    }

                    const allowedTypes = [
                        "image/jpeg",
                        "image/png",
                        "image/webp"
                    ];

                    if (!allowedTypes.includes(file.type)) {
                        photoMessage.textContent =
                            "Only JPG, PNG and WEBP images are allowed.";
                        return;
                    }

                    if (file.size > 5 * 1024 * 1024) {
                        photoMessage.textContent =
                            "Photograph must be smaller than 5 MB.";
                        return;
                    }

                    const formData = new FormData();
                    formData.append("plantPhoto", file);

                    try {
                        photoButton.disabled = true;
                        photoMessage.textContent = "Uploading photograph...";

                        const uploadResponse = await fetch(
                            `/api/growth/${plant._id}/photo`,
                            {
                                method: "POST",
                                body: formData
                            }
                        );

                        const uploadData = await uploadResponse.json();

                        if (!uploadResponse.ok || !uploadData.success) {
                            throw new Error(
                                uploadData.message || "Upload failed."
                            );
                        }

                        showMessage(
                            "Plant photograph uploaded successfully! 📸",
                            true
                        );

                        await loadPlants();

                    } catch (error) {
                        photoMessage.textContent = error.message;
                    } finally {
                        photoButton.disabled = false;
                    }
                });

                // Edit plant
                const editButton = document.createElement("button");
                editButton.type = "button";
                editButton.className = "growth-button";
                editButton.textContent = "✏️ Edit Plant";

                editButton.addEventListener("click", async () => {
                    const newName = prompt(
                        "Enter plant name:",
                        plant.plantName
                    );
                    if (newName === null) return;

                    const newDate = prompt(
                        "Enter planting date (YYYY-MM-DD):",
                        new Date(plant.plantDate).toISOString().slice(0, 10)
                    );
                    if (newDate === null) return;

                    const newNotes = prompt(
                        "Enter initial observation:",
                        plant.notes || ""
                    );
                    if (newNotes === null) return;

                    if (!newName.trim() || !newDate) {
                        alert("Plant name and planting date are required.");
                        return;
                    }

                    try {
                        const editResponse = await fetch(
                            `/api/growth/${plant._id}`,
                            {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    plantName: newName,
                                    plantDate: newDate,
                                    notes: newNotes
                                })
                            }
                        );

                        const editData = await editResponse.json();

                        if (!editResponse.ok || !editData.success) {
                            throw new Error(editData.message);
                        }

                        showMessage("Plant details updated! 🌿", true);
                        await loadPlants();

                    } catch (error) {
                        alert(error.message || "Unable to edit plant.");
                    }
                });

                // Delete plant
                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "growth-button delete-button";
                deleteButton.textContent = "🗑️ Delete Plant";

                deleteButton.addEventListener("click", async () => {
                    const confirmed = confirm(
                        `Are you sure you want to delete ${plant.plantName}? Its observations and photograph will also be deleted.`
                    );

                    if (!confirmed) return;

                    try {
                        const deleteResponse = await fetch(
                            `/api/growth/${plant._id}`,
                            { method: "DELETE" }
                        );

                        const deleteData = await deleteResponse.json();

                        if (!deleteResponse.ok || !deleteData.success) {
                            throw new Error(deleteData.message);
                        }

                        showMessage("Plant record deleted successfully.", true);
                        await loadPlants();

                    } catch (error) {
                        alert(error.message || "Unable to delete plant.");
                    }
                });

                // Observation history
                const historyTitle = document.createElement("h4");
                historyTitle.textContent = "🌱 Observation History";

                const history = document.createElement("div");

                if (plant.observations && plant.observations.length > 0) {
                    plant.observations.forEach(observation => {
                        const item = document.createElement("p");
                        item.textContent =
                            new Date(observation.date).toLocaleDateString() +
                            " – " + observation.note;
                        history.appendChild(item);
                    });
                } else {
                    history.textContent = "No observations recorded yet.";
                }

                // Add observation form
                const observationForm = document.createElement("form");
                observationForm.className = "observation-form";

                const label = document.createElement("label");
                label.textContent = "Add a New Observation";

                const input = document.createElement("textarea");
                input.placeholder = "Describe new leaves, growth or changes...";
                input.required = true;
                input.rows = 3;

                const saveButton = document.createElement("button");
                saveButton.type = "submit";
                saveButton.className = "growth-button";
                saveButton.textContent = "Save Observation";

                const message = document.createElement("p");

                observationForm.append(label, input, saveButton, message);

                observationForm.addEventListener("submit", async event => {
                    event.preventDefault();

                    const note = input.value.trim();

                    if (!note) {
                        message.textContent = "Please enter an observation.";
                        return;
                    }

                    try {
                        saveButton.disabled = true;

                        const observationResponse = await fetch(
                            `/api/growth/${plant._id}/observations`,
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({ note })
                            }
                        );

                        const observationData =
                            await observationResponse.json();

                        if (!observationResponse.ok ||
                            !observationData.success) {
                            throw new Error(observationData.message);
                        }

                        showMessage("Observation saved successfully! 🌿", true);
                        await loadPlants();

                    } catch (error) {
                        message.textContent = error.message;
                    } finally {
                        saveButton.disabled = false;
                    }
                });

                card.append(
                    name,
                    date,
                    notes,
                    photoTitle,
                    photoArea,
                    photoForm,
                    editButton,
                    deleteButton,
                    historyTitle,
                    history,
                    observationForm
                );

                growthRecords.appendChild(card);
            });

        } catch (error) {
            console.error("Load Plants Error:", error);
            showMessage(error.message, false);
        }
    }

    // Add a new plant
    growthForm.addEventListener("submit", async event => {
        event.preventDefault();

        const plantName = document.getElementById("plantName").value.trim();
        const plantDate = document.getElementById("plantDate").value;
        const notes = document.getElementById("plantNotes").value.trim();

        if (!plantName || !plantDate) {
            showMessage("Please enter the plant name and planting date.", false);
            return;
        }

        try {
            const response = await fetch("/api/growth/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ plantName, plantDate, notes })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message);
            }

            showMessage("Your plant journey has started successfully! 🌱", true);
            growthForm.reset();
            await loadPlants();

        } catch (error) {
            showMessage(error.message, false);
        }
    });

    loadPlants();
});
