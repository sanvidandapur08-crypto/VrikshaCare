
const plantCareLibrary = {
    "Solanum lycopersicum": {
        name: "Tomato",
        scientificName: "Solanum lycopersicum",
        family: "Solanaceae",
        overview: "Tomato is a warm-season vegetable plant.",
        sunlight: "Provide around 6–8 hours of direct sunlight daily.",
        watering: "Maintain consistent soil moisture. Avoid waterlogging.",
        soil: "Use fertile, well-drained soil rich in organic matter.",
        careTips: ["Provide support when required.", "Remove weeds around the plant.", "Use mulch to conserve soil moisture.", "Check leaves and stems regularly."],
        concerns: ["Yellowing leaves", "Irregular leaf spots", "Wilting", "Poor flowering"]
    },

    "Ocimum tenuiflorum": {
        name: "Tulsi (Holy Basil)",
        scientificName: "Ocimum tenuiflorum",
        family: "Lamiaceae",
        overview: "Tulsi is a traditional aromatic herb widely grown in Indian gardens.",
        sunlight: "Choose a bright location with around 4–6 hours of sunlight.",
        watering: "Water when the upper layer of soil begins to feel dry. Avoid waterlogging.",
        soil: "Use well-drained soil containing organic matter.",
        careTips: ["Provide adequate sunlight.", "Remove dry leaves regularly.", "Ensure proper air circulation.", "Prune carefully to encourage healthy branching."],
        concerns: ["Yellowing leaves", "Drooping leaves", "Leaf spots", "Slow growth"]
    },

    "Rosa": {
        name: "Rose",
        scientificName: "Rosa",
        family: "Rosaceae",
        overview: "Rose is a flowering ornamental plant grown in gardens.",
        sunlight: "Provide approximately 6 hours or more of sunlight.",
        watering: "Water near the soil when the upper layer begins to dry.",
        soil: "Use fertile, well-drained soil rich in organic matter.",
        careTips: ["Remove dry flowers.", "Prune appropriately.", "Allow good air circulation.", "Check leaves regularly."],
        concerns: ["Black spots", "Yellow leaves", "Powdery growth", "Weak flowering"]
    },

    "Hibiscus rosa-sinensis": {
        name: "Hibiscus",
        scientificName: "Hibiscus rosa-sinensis",
        family: "Malvaceae",
        overview: "Hibiscus is a tropical flowering shrub.",
        sunlight: "Provide around 5–6 hours of sunlight.",
        watering: "Maintain evenly moist soil without waterlogging.",
        soil: "Use well-drained, fertile soil.",
        careTips: ["Prune lightly when appropriate.", "Remove dry flowers.", "Check for insects.", "Provide adequate sunlight."],
        concerns: ["Bud dropping", "Yellow leaves", "Leaf spots", "Poor flowering"]
    },

    "Aloe vera": {
        name: "Aloe Vera",
        scientificName: "Aloe vera",
        family: "Asphodelaceae",
        overview: "Aloe vera is a succulent plant with fleshy leaves.",
        sunlight: "Provide bright light and some direct sunlight.",
        watering: "Allow the soil to dry between watering sessions.",
        soil: "Use well-drained sandy or succulent potting soil.",
        careTips: ["Use a pot with drainage holes.", "Avoid excess watering.", "Remove damaged leaves carefully.", "Provide adequate light."],
        concerns: ["Soft leaves", "Brown leaf tips", "Root problems", "Pale leaves"]
    },

    "Azadirachta indica": {
        name: "Neem",
        scientificName: "Azadirachta indica",
        family: "Meliaceae",
        overview: "Neem is a tropical evergreen tree widely grown in India.",
        sunlight: "Choose an open location with plenty of sunlight.",
        watering: "Water young plants regularly while avoiding waterlogging. Established trees are more drought tolerant.",
        soil: "Use well-drained soil.",
        careTips: ["Allow enough growing space.", "Remove damaged branches.", "Check young leaves regularly.", "Avoid standing water."],
        concerns: ["Yellowing leaves", "Dry branches", "Leaf damage", "Slow growth"]
    },

    "Mentha": {
        name: "Mint",
        scientificName: "Mentha",
        family: "Lamiaceae",
        overview: "Mint is an aromatic herb commonly grown in containers and gardens.",
        sunlight: "Provide partial sunlight or gentle morning sunlight.",
        watering: "Keep soil consistently moist but not waterlogged.",
        soil: "Use fertile, moisture-retaining, well-drained soil.",
        careTips: ["Trim growing tips regularly.", "Use containers to manage spreading.", "Remove dry leaves.", "Maintain soil moisture."],
        concerns: ["Wilting", "Yellow leaves", "Leaf spots", "Slow growth"]
    },

    "Murraya koenigii": {
        name: "Curry Leaf",
        scientificName: "Murraya koenigii",
        family: "Rutaceae",
        overview: "Curry leaf is an aromatic plant commonly grown in Indian home gardens.",
        sunlight: "Provide around 5–6 hours of sunlight.",
        watering: "Water when the upper soil layer begins to dry.",
        soil: "Use well-drained soil containing organic matter.",
        careTips: ["Prune to encourage branching.", "Remove dry leaves.", "Provide enough growing space.", "Check leaves regularly."],
        concerns: ["Leaf curling", "Yellow leaves", "Slow growth", "Leaf damage"]
    },

    "Capsicum annuum": {
        name: "Chilli",
        scientificName: "Capsicum annuum",
        family: "Solanaceae",
        overview: "Chilli is a warm-season vegetable crop.",
        sunlight: "Provide around 6–8 hours of sunlight.",
        watering: "Maintain consistent soil moisture without waterlogging.",
        soil: "Use fertile, well-drained soil.",
        careTips: ["Provide support if required.", "Remove weeds.", "Monitor flowering and fruit development.", "Check leaves for pests."],
        concerns: ["Leaf curling", "Flower dropping", "Yellow leaves", "Fruit damage"]
    },

    "Jasminum sambac": {
        name: "Jasmine",
        scientificName: "Jasminum sambac",
        family: "Oleaceae",
        overview: "Jasmine is a fragrant flowering shrub grown in tropical gardens.",
        sunlight: "Provide around 4–6 hours of sunlight.",
        watering: "Water when the upper layer of soil begins to dry.",
        soil: "Use fertile, well-drained soil.",
        careTips: ["Prune after flowering when appropriate.", "Remove dry flowers.", "Provide sufficient sunlight.", "Maintain good air circulation."],
        concerns: ["Bud dropping", "Yellow leaves", "Poor flowering", "Leaf spots"]
    }
};

// Shared Vrikshayurveda information
const traditionalPlantKnowledge = {
    title: "Vrikshayurveda and Traditional Plant Care",
    description: "Vrikshayurveda discusses traditional Indian knowledge of soil care, seed selection, watering, plant nourishment and cultivation.",
    kunapaJala: "Kunapa Jala is a traditional liquid plant-nourishment preparation described in historical Vrikshayurveda literature. Historical descriptions should be distinguished from established modern scientific evidence."
};

window.renderPlantCare = function(scientificName, container) {

    if (!container || !scientificName) return;

    const normalizedName = scientificName.trim();

    let plant = plantCareLibrary[normalizedName];

    // Rose: support different Rosa species
    if (!plant && normalizedName.startsWith("Rosa ")) {
        plant = plantCareLibrary["Rosa"];
    }

    // Aloe: support identification variations
    if (
        !plant &&
        ["Aloe officinalis", "Aloe"].includes(normalizedName)
    ) {
        plant = plantCareLibrary["Aloe vera"];
    }

    // Mint: support different Mentha species
    if (!plant && normalizedName.startsWith("Mentha ")) {
        plant = plantCareLibrary["Mentha"];
    }

    // Curry Leaf: support both scientific name variations
    if (
        !plant &&
        normalizedName === "Bergera koenigii"
    ) {
        plant = plantCareLibrary["Murraya koenigii"];
    }

    container.replaceChildren();

    if (!plant) {
        const message = document.createElement("p");
        message.textContent = "A detailed care guide for this plant is not available in our library yet.";
        container.appendChild(message);
        return;
    }

    const section = document.createElement("section");
    section.className = "plant-care-guide";

    function addHeading(text) {
        const heading = document.createElement("h4");
        heading.textContent = text;
        section.appendChild(heading);
    }

    function addInfo(title, content) {
        addHeading(title);
        const paragraph = document.createElement("p");
        paragraph.textContent = content;
        section.appendChild(paragraph);
    }

    function addList(title, items) {
        addHeading(title);
        const list = document.createElement("ul");

        items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });

        section.appendChild(list);
    }

    addHeading("🌱 Your Plant Care Guide");
    addHeading(plant.name);

    addInfo("Scientific Name", plant.scientificName);
    addInfo("Family", plant.family);
    addInfo("About This Plant", plant.overview);
    addInfo("☀️ Sunlight", plant.sunlight);
    addInfo("💧 Watering", plant.watering);
    addInfo("🌍 Soil Requirements", plant.soil);

    addList("🍃 General Care Tips", plant.careTips);
    addList("🔎 Things to Monitor", plant.concerns);

    const traditionalCard = document.createElement("div");
    traditionalCard.className = "vriksha-care-card";

    const traditionalHeading = document.createElement("h4");
    traditionalHeading.textContent = "🌿 " + traditionalPlantKnowledge.title;

    const traditionalDescription = document.createElement("p");
    traditionalDescription.textContent = traditionalPlantKnowledge.description;

    const kunapaHeading = document.createElement("h4");
    kunapaHeading.textContent = "Kunapa Jala";

    const kunapaDescription = document.createElement("p");
    kunapaDescription.textContent = traditionalPlantKnowledge.kunapaJala;

    traditionalCard.append(
        traditionalHeading,
        traditionalDescription,
        kunapaHeading,
        kunapaDescription
    );

    section.appendChild(traditionalCard);

    const disclaimer = document.createElement("p");
    disclaimer.className = "care-disclaimer";
    disclaimer.textContent = "This is general plant-care information, not a plant disease diagnosis. Care needs may vary with climate, soil and growing conditions.";

    section.appendChild(disclaimer);
    container.appendChild(section);
};
