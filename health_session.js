// Input fields
let medicalContainer = document.getElementById("medicalContainer");
let medicalInput = document.getElementById("medical_conditions");
let radioAnswers = document.querySelectorAll('input[name="answer"]');
let btn2 = document.getElementById("btn2");

// 
radioAnswers.forEach(answer => {
    answer.addEventListener('change', function() {
        if (answer.value === "yes") {
            medicalContainer.classList.remove("hidden");
        } else {
            medicalContainer.classList.add("hidden");
            medicalInput.value = "";
            medicalError.innerText = ""; 
        }
    });
});

// 
btn2.addEventListener('click', function (e) {
    e.preventDefault();
    let isFormValid = true;

    // Grab checked values
    let duration = document.querySelector('input[name="duration"]:checked');
    let session = document.querySelector('input[name="session"]:checked');
    let answer = document.querySelector('input[name="answer"]:checked');

    // Basic Validations
    durationError.innerText = !duration ? "*please select an option" : "";
    sessionError.innerText = !session ? "*please select an option" : "";
    answerError.innerText = !answer ? "*please select an option" : "";

    if (!session || !answer) isFormValid = false;

    //Medical Conditional Validation 
    if (answer.value === "yes") {
        if (medicalInput.value.trim() === "") {
            medicalInput.style.borderColor = "red";
            medicalError.innerText = "*fill your medical condition(s)";
            isFormValid = false;
        } else {
            medicalInput.style.borderColor = "green";
            medicalError.innerText = "";
        }
    }

    // FINAL SUBMISSION
    if (isFormValid) {
        // Retrieve existing personal info
        let currentData = JSON.parse(localStorage.getItem("userApplication")) || {};

        // Merge new data
        let healthData = {
            ...currentData,
            medicalStatus: answer.value,
            medicalDetails: medicalInput.value || "",
            duration: duration.value,
            session: session.value
        };

        localStorage.setItem("userApplication", JSON.stringify(healthData));
        window.location.href = "carrer.html";
    }
});

