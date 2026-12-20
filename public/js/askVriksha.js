
document.addEventListener("DOMContentLoaded", () => {

    const categorySelect = document.getElementById("questionCategory");
    const questionSelect = document.getElementById("plantQuestion");
    const languageSelect = document.getElementById("answerLanguage");
    const askButton = document.getElementById("askButton");
    const answerResult = document.getElementById("answerResult");

    const knowledge = {

        watering: {
            en: [
                ["How often should I water my plants?",
                "Watering depends on the plant species, soil and weather. Check the top layer of soil before watering. Water when it begins to feel dry and ensure excess water can drain away."],
                ["Why is overwatering harmful?",
                "Excess water can reduce air spaces in the soil and affect root health. Use well-draining soil and avoid keeping roots constantly waterlogged."]
            ],
            kn: [
                ["ಗಿಡಗಳಿಗೆ ಎಷ್ಟು ಬಾರಿ ನೀರು ಹಾಕಬೇಕು?",
                "ಗಿಡದ ಜಾತಿ, ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನೀರು ಹಾಕಬೇಕು. ನೀರು ಹಾಕುವ ಮೊದಲು ಮಣ್ಣಿನ ಮೇಲಿನ ಪದರವನ್ನು ಪರಿಶೀಲಿಸಿ. ಮಣ್ಣು ಒಣಗಲು ಪ್ರಾರಂಭಿಸಿದಾಗ ನೀರು ಹಾಕಿ."],
                ["ಅತಿಯಾಗಿ ನೀರು ಹಾಕುವುದು ಏಕೆ ಹಾನಿಕಾರಕ?",
                "ಅತಿಯಾದ ನೀರು ಬೇರುಗಳಿಗೆ ಅಗತ್ಯವಾದ ಗಾಳಿಯನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು. ನೀರು ಸರಿಯಾಗಿ ಹೊರಹೋಗುವ ಮಣ್ಣನ್ನು ಬಳಸಿ."]
            ],
            hi: [
                ["पौधों को कितनी बार पानी देना चाहिए?",
                "पानी देने की मात्रा पौधे, मिट्टी और मौसम पर निर्भर करती है। पानी देने से पहले मिट्टी की ऊपरी परत जाँचें। मिट्टी सूखने लगे तो पानी दें।"],
                ["अधिक पानी देना हानिकारक क्यों है?",
                "अधिक पानी मिट्टी में हवा की मात्रा कम कर सकता है और जड़ों को प्रभावित कर सकता है। उचित जल निकासी वाली मिट्टी का उपयोग करें।"]
            ]
        },

        soil: {
            en: [
                ["Why is healthy soil important?",
                "Healthy soil supports root growth and provides water, air and essential nutrients. Vrikshayurveda gives importance to understanding soil quality."],
                ["How can I improve soil health?",
                "Maintain suitable drainage, add properly matured compost where appropriate, and avoid excessive soil disturbance."]
            ],
            kn: [
                ["ಆರೋಗ್ಯಕರ ಮಣ್ಣು ಏಕೆ ಮುಖ್ಯ?",
                "ಆರೋಗ್ಯಕರ ಮಣ್ಣು ಬೇರುಗಳ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ನೀರು, ಗಾಳಿ ಹಾಗೂ ಅಗತ್ಯ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ."],
                ["ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಹೇಗೆ ಸುಧಾರಿಸಬಹುದು?",
                "ಸರಿಯಾದ ನೀರಿನ ಹರಿವು ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ. ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕೊಳೆತ ಕಾಂಪೋಸ್ಟ್ ಬಳಸಿ."]
            ],
            hi: [
                ["स्वस्थ मिट्टी क्यों महत्वपूर्ण है?",
                "स्वस्थ मिट्टी जड़ों की वृद्धि में मदद करती है और पानी, हवा तथा आवश्यक पोषक तत्व प्रदान करती है।"],
                ["मिट्टी की गुणवत्ता कैसे सुधारें?",
                "मिट्टी में उचित जल निकासी बनाए रखें और आवश्यकता के अनुसार अच्छी तरह तैयार खाद का उपयोग करें।"]
            ]
        },

        leaves: {
            en: [
                ["Why are my plant leaves turning yellow?",
                "Yellow leaves may be associated with watering problems, nutrient deficiencies, poor drainage or natural ageing. Observe the soil and plant carefully."],
                ["Why do leaves develop brown spots?",
                "Brown spots can have several causes, including environmental stress and plant diseases. Check moisture and whether the spots are spreading."]
            ],
            kn: [
                ["ಗಿಡದ ಎಲೆಗಳು ಹಳದಿಯಾಗಲು ಕಾರಣವೇನು?",
                "ನೀರಿನ ಸಮಸ್ಯೆ, ಪೋಷಕಾಂಶಗಳ ಕೊರತೆ, ನೀರಿನ ಸರಿಯಾದ ಹರಿವಿನ ಅಭಾವ ಅಥವಾ ನೈಸರ್ಗಿಕ ವಯಸ್ಸಾಗುವಿಕೆಯಿಂದ ಎಲೆಗಳು ಹಳದಿಯಾಗಬಹುದು."],
                ["ಎಲೆಗಳಲ್ಲಿ ಕಂದು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳು ಏಕೆ ಕಾಣಿಸುತ್ತವೆ?",
                "ಪರಿಸರದ ಒತ್ತಡ ಅಥವಾ ಸಸ್ಯ ರೋಗಗಳಿಂದ ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಬಹುದು. ಅವು ಹರಡುತ್ತಿವೆಯೇ ಎಂದು ಗಮನಿಸಿ."]
            ],
            hi: [
                ["पौधों की पत्तियाँ पीली क्यों हो रही हैं?",
                "पानी की समस्या, पोषक तत्वों की कमी, खराब जल निकासी या प्राकृतिक उम्र बढ़ने के कारण पत्तियाँ पीली हो सकती हैं।"],
                ["पत्तियों पर भूरे धब्बे क्यों आते हैं?",
                "भूरे धब्बे पर्यावरणीय तनाव या पौधों की बीमारियों के कारण हो सकते हैं। देखें कि धब्बे फैल रहे हैं या नहीं।"]
            ]
        },

        nourishment: {
            en: [
                ["What is natural plant nourishment?",
                "Natural plant nourishment involves suitable organic materials such as properly matured compost."],
                ["What is Kunapa Jala?",
                "Kunapa Jala is a traditional preparation mentioned in Vrikshayurveda literature in the context of plant nourishment. Its traditional description should not be treated as a verified modern recipe."]
            ],
            kn: [
                ["ನೈಸರ್ಗಿಕ ಸಸ್ಯ ಪೋಷಣೆ ಎಂದರೇನು?",
                "ಸರಿಯಾಗಿ ತಯಾರಿಸಿದ ಕಾಂಪೋಸ್ಟ್‌ನಂತಹ ಸೂಕ್ತ ಸಾವಯವ ವಸ್ತುಗಳನ್ನು ಬಳಸುವುದನ್ನು ನೈಸರ್ಗಿಕ ಸಸ್ಯ ಪೋಷಣೆ ಎಂದು ಕರೆಯಬಹುದು."],
                ["ಕುಣಪ ಜಲ ಎಂದರೇನು?",
                "ಕುಣಪ ಜಲವು ವೃಕ್ಷಾಯುರ್ವೇದ ಸಾಹಿತ್ಯದಲ್ಲಿ ಸಸ್ಯ ಪೋಷಣೆಯ ಸಂದರ್ಭದಲ್ಲಿ ಉಲ್ಲೇಖಿಸಲಾದ ಸಾಂಪ್ರದಾಯಿಕ ತಯಾರಿಕೆಯಾಗಿದೆ. ಇದರ ಸಾಂಪ್ರದಾಯಿಕ ವಿವರಣೆಯನ್ನು ಆಧುನಿಕವಾಗಿ ಪರಿಶೀಲಿಸಿದ ವಿಧಾನವೆಂದು ಪರಿಗಣಿಸಬಾರದು."]
            ],
            hi: [
                ["प्राकृतिक पौध पोषण क्या है?",
                "प्राकृतिक पौध पोषण में अच्छी तरह तैयार की गई खाद जैसे उपयुक्त जैविक पदार्थ शामिल होते हैं।"],
                ["कुनप जल क्या है?",
                "कुनप जल का उल्लेख वृक्षायुर्वेद साहित्य में पौधों के पोषण के संदर्भ में मिलता है। इसके पारंपरिक विवरण को आधुनिक रूप से सत्यापित नुस्खा नहीं मानना चाहिए।"]
            ]
        },

        growth: {
            en: [
                ["What helps plants grow well?",
                "Plants generally need suitable sunlight, water, healthy soil, nutrients and enough space."],
                ["Why is regular plant observation important?",
                "Regular observation helps identify changes in leaves, stems, soil moisture and growth."]
            ],
            kn: [
                ["ಗಿಡಗಳು ಚೆನ್ನಾಗಿ ಬೆಳೆಯಲು ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
                "ಗಿಡಗಳಿಗೆ ಸೂಕ್ತವಾದ ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು, ಆರೋಗ್ಯಕರ ಮಣ್ಣು, ಪೋಷಕಾಂಶಗಳು ಮತ್ತು ಸಾಕಷ್ಟು ಸ್ಥಳ ಬೇಕಾಗುತ್ತದೆ."],
                ["ಗಿಡಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಗಮನಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?",
                "ನಿಯಮಿತ ವೀಕ್ಷಣೆಯಿಂದ ಎಲೆಗಳು, ಕಾಂಡಗಳು, ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಬೆಳವಣಿಗೆಯಲ್ಲಿನ ಬದಲಾವಣೆಗಳನ್ನು ಗುರುತಿಸಬಹುದು."]
            ],
            hi: [
                ["पौधों की अच्छी वृद्धि में क्या मदद करता है?",
                "पौधों को उचित धूप, पानी, स्वस्थ मिट्टी, पोषक तत्व और पर्याप्त जगह की आवश्यकता होती है।"],
                ["पौधों का नियमित निरीक्षण क्यों जरूरी है?",
                "नियमित निरीक्षण से पत्तियों, तनों, मिट्टी की नमी और वृद्धि में होने वाले बदलावों को पहचाना जा सकता है।"]
            ]
        },

        vrikshayurveda: {
            en: [
                ["What is Vrikshayurveda?",
                "Vrikshayurveda is a traditional Indian body of knowledge about plants and their cultivation, including soil, seeds, planting and nourishment."],
                ["How does Vrikshayurveda relate to modern gardening?",
                "Vrikshayurveda provides historical knowledge about plant cultivation. Modern gardening adds scientific methods and evidence."]
            ],
            kn: [
                ["ವೃಕ್ಷಾಯುರ್ವೇದ ಎಂದರೇನು?",
                "ವೃಕ್ಷಾಯುರ್ವೇದವು ಸಸ್ಯಗಳು ಮತ್ತು ಅವುಗಳ ಕೃಷಿಯ ಕುರಿತು ಮಣ್ಣು, ಬೀಜಗಳು, ನೆಡುವಿಕೆ ಮತ್ತು ಪೋಷಣೆಯನ್ನು ಒಳಗೊಂಡಿರುವ ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಜ್ಞಾನವಾಗಿದೆ."],
                ["ವೃಕ್ಷಾಯುರ್ವೇದವು ಆಧುನಿಕ ತೋಟಗಾರಿಕೆಗೆ ಹೇಗೆ ಸಂಬಂಧಿಸಿದೆ?",
                "ವೃಕ್ಷಾಯುರ್ವೇದವು ಸಸ್ಯ ಕೃಷಿಯ ಕುರಿತು ಐತಿಹಾಸಿಕ ಜ್ಞಾನವನ್ನು ಒದಗಿಸುತ್ತದೆ. ಆಧುನಿಕ ತೋಟಗಾರಿಕೆಯು ವೈಜ್ಞಾನಿಕ ವಿಧಾನಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ."]
            ],
            hi: [
                ["वृक्षायुर्वेद क्या है?",
                "वृक्षायुर्वेद पौधों और उनकी खेती से संबंधित पारंपरिक भारतीय ज्ञान है। इसमें मिट्टी, बीज, रोपण और पोषण जैसे विषय शामिल हैं।"],
                ["वृक्षायुर्वेद का आधुनिक बागवानी से क्या संबंध है?",
                "वृक्षायुर्वेद पौधों की खेती का ऐतिहासिक ज्ञान प्रदान करता है। आधुनिक बागवानी में वैज्ञानिक तरीकों और प्रमाणों का उपयोग किया जाता है।"]
            ]
        }
    };

    categorySelect.addEventListener("change", () => {

        const category = categorySelect.value;
        const language = languageSelect.value;

        questionSelect.innerHTML = '<option value="">Select a question</option>';

        answerResult.textContent = "Your answer will appear here.";

        if (!category || !knowledge[category]) {
            questionSelect.disabled = true;
            return;
        }

        knowledge[category][language].forEach((item, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.textContent = item[0];
            questionSelect.appendChild(option);
        });

        questionSelect.disabled = false;
    });

    languageSelect.addEventListener("change", () => {
        categorySelect.dispatchEvent(new Event("change"));
    });

    askButton.addEventListener("click", () => {

        const category = categorySelect.value;
        const language = languageSelect.value;
        const questionIndex = questionSelect.value;

        if (!category) {
            answerResult.textContent = "Please select a category first.";
            return;
        }

        if (questionIndex === "") {
            answerResult.textContent = "Please select a question.";
            return;
        }

        const selectedAnswer =
            knowledge[category][language][Number(questionIndex)];

        answerResult.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent =
            language === "kn" ? "🌿 ವೃಕ್ಷಕೇರ್ ಉತ್ತರ" :
            language === "hi" ? "🌿 वृक्षकेयर का उत्तर" :
            "🌿 VrikshaCare Answer";

        const question = document.createElement("p");
        question.textContent = selectedAnswer[0];

        const answer = document.createElement("p");
        answer.textContent = selectedAnswer[1];

        answerResult.appendChild(heading);
        answerResult.appendChild(question);
        answerResult.appendChild(answer);
    });
    
    const listenButton = document.getElementById("listenAnswer");
    const stopButton = document.getElementById("stopAnswer");
    const voiceMessage = document.getElementById("voiceMessage");

    listenButton.addEventListener("click", () => {

        const category = categorySelect.value;
        const language = languageSelect.value;
        const questionIndex = questionSelect.value;

        if (!category || questionIndex === "") {
            voiceMessage.textContent = "Please select a question and get its answer first.";
            return;
        }

        if (!("speechSynthesis" in window)) {
            voiceMessage.textContent = "Voice reading is not supported in this browser.";
            return;
        }

        window.speechSynthesis.cancel();

        const selectedAnswer =
            knowledge[category][language][Number(questionIndex)];

        const speech = new SpeechSynthesisUtterance(
            selectedAnswer[0] + ". " + selectedAnswer[1]
        );

        speech.lang =
            language === "kn" ? "kn-IN" :
            language === "hi" ? "hi-IN" :
            "en-IN";

        speech.onstart = () => {
            voiceMessage.textContent = "Playing answer...";
        };

        speech.onend = () => {
            voiceMessage.textContent = "Finished reading the answer.";
        };

        speech.onerror = () => {
            voiceMessage.textContent = "Voice playback is unavailable for this language.";
        };

        window.speechSynthesis.speak(speech);
    });

    stopButton.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        voiceMessage.textContent = "Voice stopped.";
    });

});
