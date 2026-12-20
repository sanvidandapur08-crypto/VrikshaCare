
document.addEventListener("DOMContentLoaded", () => {
    const reminderForm = document.getElementById("reminderForm");
    const reminderList = document.getElementById("reminderList");
    const reminderMessage = document.getElementById("reminderMessage");

    function showMessage(message, success) {
        reminderMessage.textContent = message;
        reminderMessage.style.color = success ? "green" : "red";
    }

    async function loadReminders() {
        try {
            const response = await fetch("/api/reminders/my-reminders");
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to load reminders.");
            }

            reminderList.innerHTML = "";

            if (data.reminders.length === 0) {
                reminderList.textContent =
                    "🌱 No reminders yet. Create your first care reminder!";
                return;
            }

            data.reminders.forEach(reminder => {
                const card = document.createElement("div");
                card.className = "reminder-card";

                const title = document.createElement("h3");
                title.textContent = "🌿 " + reminder.plantName;

                const activity = document.createElement("p");
                activity.textContent = "Activity: " + reminder.activity;

                const date = document.createElement("p");
                date.textContent = "Reminder Date: " +
                    new Date(reminder.reminderDate).toLocaleDateString();

                const notes = document.createElement("p");
                notes.textContent = "Notes: " +
                    (reminder.notes || "No additional notes.");

                const status = document.createElement("p");
                status.textContent = reminder.isCompleted
                    ? "✅ Completed"
                    : "⏳ Pending";

                // Completion button
                const statusButton = document.createElement("button");
                statusButton.type = "button";
                statusButton.className = "growth-button";
                statusButton.textContent = reminder.isCompleted
                    ? "Mark as Pending"
                    : "Mark as Completed";

                statusButton.addEventListener("click", async () => {
                    try {
                        statusButton.disabled = true;

                        const statusResponse = await fetch(
                            `/api/reminders/${reminder._id}/status`,
                            {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    isCompleted: !reminder.isCompleted
                                })
                            }
                        );

                        const statusData = await statusResponse.json();

                        if (!statusResponse.ok || !statusData.success) {
                            throw new Error(statusData.message);
                        }

                        showMessage("Reminder status updated! 🌱", true);
                        await loadReminders();

                    } catch (error) {
                        alert(error.message || "Unable to update reminder.");
                    } finally {
                        statusButton.disabled = false;
                    }
                });

                // Delete button
                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "growth-button delete-button";
                deleteButton.textContent = "🗑️ Delete Reminder";

                deleteButton.addEventListener("click", async () => {
                    if (!confirm("Delete this reminder?")) return;

                    try {
                        deleteButton.disabled = true;

                        const deleteResponse = await fetch(
                            `/api/reminders/${reminder._id}`,
                            { method: "DELETE" }
                        );

                        const deleteData = await deleteResponse.json();

                        if (!deleteResponse.ok || !deleteData.success) {
                            throw new Error(deleteData.message);
                        }

                        showMessage("Reminder deleted successfully.", true);
                        await loadReminders();

                    } catch (error) {
                        alert(error.message || "Unable to delete reminder.");
                    } finally {
                        deleteButton.disabled = false;
                    }
                });

                card.append(
                    title,
                    activity,
                    date,
                    notes,
                    status,
                    statusButton,
                    deleteButton
                );

                reminderList.appendChild(card);
            });

        } catch (error) {
            console.error("Load Reminders Error:", error);
            reminderList.textContent = error.message;
        }
    }

    // Save a new reminder
    reminderForm.addEventListener("submit", async event => {
        event.preventDefault();

        const plantName = document.getElementById("reminderPlant").value.trim();
        const activity = document.getElementById("reminderType").value;
        const reminderDate = document.getElementById("reminderDate").value;
        const notes = document.getElementById("reminderNotes").value.trim();

        if (!plantName || !activity || !reminderDate) {
            showMessage("Please complete all required fields.", false);
            return;
        }

        try {
            const response = await fetch("/api/reminders/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    plantName,
                    activity,
                    reminderDate,
                    notes
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to save reminder.");
            }

            showMessage("Care reminder added successfully! 🌿", true);
            reminderForm.reset();

            await loadReminders();

        } catch (error) {
            showMessage(error.message, false);
        }
    });

    // Load saved reminders when page opens
    loadReminders();
});
