// ALL INPUTS Fields
let inputFirstName = document.getElementById("first_name");
let inputLastName = document.getElementById("last_name");
let inputEmail = document.getElementById("email");
let inputPhone = document.getElementById("phone");
let inputAge = document.getElementById("age");
let inputGender = document.getElementById("gender");
let inputGuardianName = document.getElementById("guardian_name");
let inputGuardianPhone = document.getElementById("guardian_phone");
let inputRelationship = document.getElementById("relationship");
let inputCity = document.getElementById("city_name");

let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let firstNameError = document.getElementById("firstNameError");
let lastNameError = document.getElementById("lastNameError");
let emailError = document.getElementById("emailError");
let phoneError = document.getElementById("phoneError");
let genderError = document.getElementById("genderError");
let ageError = document.getElementById("ageError");
let guardianPhoneError = document.getElementById("guardianPhoneError");
let guardianNameError = document.getElementById("guardianNameError");
let minorError = document.getElementById("minorError");
let relationshipError = document.getElementById("relationshipError");
let cityError = document.getElementById("cityError");

let btn = document.getElementById("btn");

btn.addEventListener("click", function (e) {
    e.preventDefault();

    let isFormValid = true;

    // First Name
    if (inputFirstName.value == "" || inputFirstName.value == null) {
        inputFirstName.style.borderColor = "red";
        firstNameError.innerText = "*first name required";
        isFormValid = false;
    } else {
        inputFirstName.style.borderColor = "green";
        firstNameError.innerText = "";
    }

    // Last Name
    if (inputLastName.value == "" || inputLastName.value == null) {
        inputLastName.style.borderColor = "red";
        lastNameError.innerText = "*last name required";
        isFormValid = false;
    } else {
        inputLastName.style.borderColor = "green";
        lastNameError.innerText = "";
    }

    // Email
    if (inputEmail.value == "" || inputEmail.value == null) {
        inputEmail.style.borderColor = "red";
        emailError.innerText = "*email required";
        isFormValid = false;
    } else if (!emailRegex.test(inputEmail.value)) {
        inputEmail.style.borderColor = "red";
        emailError.innerText = "*invalid email format";
        isFormValid = false;
    } else {
        inputEmail.style.borderColor = "green";
        emailError.innerText = "";
    }

    // Personal Phone
    if (inputPhone.value == "" || inputPhone.value == null) {
        inputPhone.style.borderColor = "red";
        phoneError.innerText = "*phone number required";
        isFormValid = false;
    } else {
        inputPhone.style.borderColor = "green";
        phoneError.innerText = "";
    }

    // Gender
    if (inputGender.value == "" || inputGender.value == null) {
        inputGender.style.borderColor = "red";
        genderError.innerText = "*select your gender";
        isFormValid = false;
    } else {
        inputGender.style.borderColor = "green";
        genderError.innerText = "";
    }

    // Age
    if (inputAge.value == "" || inputAge.value == null) {
        inputAge.style.borderColor = "red";
        ageError.innerText = "*age input required";
        isFormValid = false;
    } else {
        inputAge.style.borderColor = "green";
        ageError.innerText = "";

        let birthDate = new Date(inputAge.value);//Input dob fron user
        let today = new Date();//Current date
        let age = today.getFullYear() - birthDate.getFullYear();
        let monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff == 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (age < 18) {
            minorError.innerText = "*you are a minor";
            document.querySelector(".guardian_info").classList.remove("hidden");
            document.querySelector(".guardian_header").classList.remove("hidden");

            // Guardian Name
            if (inputGuardianName.value == "" || inputGuardianName.value == null) {
                inputGuardianName.style.borderColor = "red";
                guardianNameError.innerText = "*guardian's name required";
                isFormValid = false;
            } else {
                inputGuardianName.style.borderColor = "green";
                guardianNameError.innerText = "";
            }

            // Guardian Phone
            if (inputGuardianPhone.value == "" || inputGuardianPhone.value == null) {
                inputGuardianPhone.style.borderColor = "red";
                guardianPhoneError.innerText = "*guardian phone required";
                isFormValid = false;
            } else {
                inputGuardianPhone.style.borderColor = "green";
                guardianPhoneError.innerText = "";
            }
               // Guardian Relationship
            if (inputRelationship.value == "" || inputRelationship.value == null) {
                inputRelationship.style.borderColor = "red";
                relationshipError.innerText = "*city required";
                isFormValid = false;
            } else {
                inputRelationship.style.borderColor = "green";
                relationshipError.innerText = "";
            }

            // Guardian City
            if (inputCity.value == "" || inputCity.value == null) {
                inputCity.style.borderColor = "red";
                cityError.innerText = "*city required";
                isFormValid = false;
            } else {
                inputCity.style.borderColor = "green";
                cityError.innerText = "";
            }
        } else {
            minorError.innerText = "";
            document.querySelector(".guardian_info").classList.add("hidden");
            document.querySelector(".guardian_header").classList.add("hidden");
        }
    }
    if (isFormValid === true) {
        //Storage 
        let personalInfo = {
            firstName: inputFirstName.value,
            lastName: inputLastName.value,
            email: inputEmail.value,
            age: inputAge.value,
            gender: inputGender.value,
            city: inputCity.value,
            guardianName: inputGuardianName.value || "N/A"


        };

        localStorage.setItem("personalStep", JSON.stringify(personalInfo));

        window.location.href = "health_session.html";
    }
});

