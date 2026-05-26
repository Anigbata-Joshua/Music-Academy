let instrumentSelect = document.getElementById("instruments");
let carrer_btn = document.getElementById("carrer_btn");
let inputDuration = document.getElementById("duration");

// Helper to hide all containers
function hideAllContainers() {
    let containers = ["piano", "guitar", "drums", "vocalist", "violin", "saxophonist"];
    containers.forEach(instrument => {
        let picked = document.getElementById(instrument + "Container");
        if (picked) picked.style.display = "none";
    });
}

instrumentSelect.addEventListener("change", function () {
    hideAllContainers();

    let userChoice = instrumentSelect.value;
    if (userChoice !== "") {
        // Removed the space to match "pianoContainer"
        let containerId = userChoice + "Container";
        let target = document.getElementById(containerId);
        if (target) target.style.display = "block";
    }
});

carrer_btn.addEventListener("click", function (e) {
    e.preventDefault();

    let inputExperience = document.getElementById("experience").value;
    let instrumentValue = instrumentSelect.value;

    //Errors Fields
    document.getElementById("experienceError").innerText = "";
    document.getElementById("instrumentsError").innerText = "";

    let fieldError = false;

    //Validation Field
        //Duration
            if (inputDuration.value == "" || inputDuration.value == null) {
                inputDuration.style.borderColor = "red";
                durationError.innerText = "*guardian's name required";
                isFormValid = false;
            } else {
                inputDuration.style.borderColor = "green";
                durationError.innerText = "";
            }


    if (inputExperience === "") {
        document.getElementById("experienceError").innerText = "* Selection required";
        fieldError = true;
    }

    if (instrumentValue === "") {
        document.getElementById("instrumentsError").innerText = "* Path required";
        fieldError = true;
    } else {
        let tutorSelect = document.getElementById(instrumentValue);
        let errorSpan = document.getElementById(instrumentValue + "Error");

        if (tutorSelect && tutorSelect.value === "") {
            errorSpan.innerText = "* Please assign a tutor for " + instrumentValue;
            fieldError = true;
        }
    }

    if (!fieldError) {
        // 1. Get the data from the dropdowns RIGHT NOW
        let selectedExp = document.getElementById("experience").value;
        let selectedDuration = document.getElementById("duration").value;
        let selectedInst = instrumentSelect.value;



        // 2. Get the saved Personal Info
        let personalData = JSON.parse(localStorage.getItem("personalStep")) || {};
        let healthData = JSON.parse(localStorage.getItem("userApplication")) || {};

        // 3. Calculate Real Age (The code i wrote earlier)
        let displayAge = "N/A";
        if (personalData.age) {
            let birthDate = new Date(personalData.age);
            let today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            if (today.getMonth() < birthDate.getMonth() ||
                (today.getMonth() == birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
                age--;
            }
            displayAge = age + " Years Old";
        }

        // 4. Send to Modal (Verify these IDs exist in your HTML!)
        document.getElementById("modalFullName").innerText = `${personalData.firstName || ""} ${personalData.lastName || ""}`;
        document.getElementById("modalAge").innerText = displayAge;
        document.getElementById("modalPath").innerText = selectedInst.toUpperCase();
        document.getElementById("modalExperience").innerText = selectedExp.charAt(0).toUpperCase() + selectedExp.slice(1) || "None Selected";
        document.getElementById("modalDuration").innerText = selectedDuration || "N/A";
        document.getElementById("modalGuardian").innerText = personalData.guardianName || "N/A";
        document.getElementById("modalMedicalConditions").innerText = healthData.medicalConditions || "None Reported";;

        // 5. Show Modal
        document.getElementById("successModal").classList.remove("hidden");
        document.getElementById("successModal").classList.add("flex");
    }
});