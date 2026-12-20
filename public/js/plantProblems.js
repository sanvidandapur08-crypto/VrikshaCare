
const plantProblems = {

    "yellow-leaves": {
        title: "Yellow Leaves",
        emoji: "🍂",

        causes: [
            "Irregular watering",
            "Poor soil drainage",
            "Possible nutrient deficiency",
            "Natural ageing of older leaves"
        ],

        care: [
            "Check the soil moisture before watering.",
            "Make sure excess water can drain away.",
            "Observe whether yellowing affects older or younger leaves.",
            "Check the plant regularly for further changes."
        ],

        traditional:
            "Vrikshayurveda emphasises soil condition, proper nourishment and suitable watering practices."
    },


    "wilting": {
        title: "Wilting Leaves",
        emoji: "🥀",

        causes: [
            "Insufficient water",
            "Excessive soil moisture",
            "Root stress",
            "High temperature"
        ],

        care: [
            "Check the soil before adding more water.",
            "Improve drainage if the soil remains waterlogged.",
            "Protect the plant from extreme heat where practical.",
            "Observe whether the plant recovers after conditions improve."
        ],

        traditional:
            "Traditional Vrikshayurveda knowledge discusses suitable watering and maintaining favourable soil conditions."
    },


    "leaf-spots": {
        title: "Leaf Spots",
        emoji: "🍃",

        causes: [
            "Possible fungal or bacterial infection",
            "Water splashing onto leaves",
            "Environmental stress",
            "Other leaf disorders"
        ],

        care: [
            "Observe the colour, shape and spread of the spots.",
            "Avoid unnecessary wetting of leaves.",
            "Keep the area around the plant clean.",
            "Seek agricultural expert guidance if spots continue spreading."
        ],

        traditional:
            "Vrikshayurveda includes traditional discussions of plant protection and maintaining plant health."
    },


    "poor-growth": {
        title: "Poor Plant Growth",
        emoji: "🌱",

        causes: [
            "Insufficient sunlight",
            "Unsuitable soil conditions",
            "Irregular watering",
            "Possible nutrient imbalance"
        ],

        care: [
            "Check whether the plant receives sufficient sunlight.",
            "Review soil drainage and growing conditions.",
            "Maintain regular watering based on soil moisture.",
            "Seek soil testing if poor growth continues."
        ],

        traditional:
            "Vrikshayurveda discusses seed, soil and plant nourishment as important aspects of cultivation."
    }

};


// =====================================
// DISPLAY PLANT PROBLEM
// =====================================

window.showPlantProblem = function(problemKey, container) {

    const problem = plantProblems[problemKey];

    if (!problem || !container) {
        return;
    }

    // Clear previous result
    container.innerHTML = "";

    // Main result card
    const section = document.createElement("div");

    section.className = "problem-result-card";


    // Heading
    const heading = document.createElement("h3");

    heading.textContent =
        problem.emoji + " " + problem.title;

    section.appendChild(heading);


    // Possible causes heading
    const causesHeading = document.createElement("h4");

    causesHeading.textContent = "🔍 Possible Causes";

    section.appendChild(causesHeading);


    // Causes list
    const causesList = document.createElement("ul");

    problem.causes.forEach(function(cause) {

        const item = document.createElement("li");

        item.textContent = cause;

        causesList.appendChild(item);

    });

    section.appendChild(causesList);


    // Care heading
    const careHeading = document.createElement("h4");

    careHeading.textContent = "🌿 Suggested Care Steps";

    section.appendChild(careHeading);


    // Care list
    const careList = document.createElement("ul");

    problem.care.forEach(function(step) {

        const item = document.createElement("li");

        item.textContent = step;

        careList.appendChild(item);

    });

    section.appendChild(careList);


    // Vrikshayurveda information
    const traditionalCard = document.createElement("div");

    traditionalCard.className = "problem-traditional-card";


    const traditionalHeading = document.createElement("h4");

    traditionalHeading.textContent =
        "🌱 Vrikshayurveda Knowledge";

    const traditionalText = document.createElement("p");

    traditionalText.textContent = problem.traditional;

    traditionalCard.appendChild(traditionalHeading);

    traditionalCard.appendChild(traditionalText);

    section.appendChild(traditionalCard);


    // Disclaimer
    const disclaimer = document.createElement("p");

    disclaimer.className = "problem-disclaimer";

    disclaimer.textContent =
        "These are general educational care suggestions, not a confirmed diagnosis. Different causes can produce similar symptoms. Consult an agricultural expert if the problem persists.";

    section.appendChild(disclaimer);


    // Display result
    container.appendChild(section);

};
