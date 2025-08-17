// 1️⃣ Arrays first
const states = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
    "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa",
    "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun",
    "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"
];
const genders = ["Male", "Female"];

// 2️⃣ Functions next
function loadStates() {
    const stateSelect = document.getElementById("ORIGIN");
    if (!stateSelect) return;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select State";
    placeholder.disabled = true;
    placeholder.selected = true;
    stateSelect.appendChild(placeholder);

    states.forEach(state => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

function loadGenders() {
    const genderSelect = document.getElementById("GENDER");
    if (!genderSelect) return;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select Gender";
    placeholder.disabled = true;
    placeholder.selected = true;
    genderSelect.appendChild(placeholder);

    genders.forEach(gender => {
        const option = document.createElement("option");
        option.value = gender;
        option.textContent = gender;
        genderSelect.appendChild(option);
    });
}

// 3️⃣ Event listener for when HTML is ready
document.addEventListener("DOMContentLoaded", function () {
    loadStates();
    loadGenders();
});


function RegisterContributor() {
    const surNameInput = document.getElementById("SURNAME");
    const firstNameInput = document.getElementById("FIRSTNAME");
    const otherNamesInput = document.getElementById("OTHERNAMES");
    const mobileNoInput = document.getElementById("NUMBER");
    const addressInput = document.getElementById("ADDRESS");
    const genderInput = document.getElementById("GENDER");
    const dateOfBirthInput = document.getElementById("D.O.B");
    const stateOfOriginInput = document.getElementById("ORIGIN");
    const traderTypeInput = document.getElementById("TRADER");
    const shopNumberInput = document.getElementById("SHOPNUM");
    const contributionNumberInput = document.getElementById("CONTRIBUTENUM");
    const submitBtnInput = document.getElementById("SUBMITBtn");

    const surName = surNameInput.value;
    const firstName = firstNameInput.value;
    const otherNames = otherNamesInput.value;
    const mobileNo = mobileNoInput.value;
    const address = addressInput.value;
    const gender = genderInput.value;
    const dateOfBirth = dateOfBirthInput.value;
    const stateOfOrigin = stateOfOriginInput.value;
    const traderType = traderTypeInput.value;
    const shopNumber = shopNumberInput.value;
    const contributionNumber = contributionNumberInput.value;


    if (surName === "") {
        alert("Kindly enter your surname");
        return;
    }

    if (surName.length < 2 || surName.length > 30) {
        alert("Surname is either too short or too long");
        return;
    }

    if (
        surName.includes("0") ||
        surName.includes("1") ||
        surName.includes("2") ||
        surName.includes("3") ||
        surName.includes("4") ||
        surName.includes("5") ||
        surName.includes("6") ||
        surName.includes("7") ||
        surName.includes("8") ||
        surName.includes("9") ||
        surName.includes("!") ||
        surName.includes("@") ||
        surName.includes("#") ||
        surName.includes("$") ||
        surName.includes("%") ||
        surName.includes("^") ||
        surName.includes("&") ||
        surName.includes("*") ||
        surName.includes(")") ||
        surName.includes("_") ||
        surName.includes("-") ||
        surName.includes("<") ||
        surName.includes(">") ||
        surName.includes(".") ||
        surName.includes("+") ||
        surName.includes("=") ||
        surName.includes("|") ||
        surName.includes("\\") ||
        surName.includes("/") ||
        surName.includes("`") ||
        surName.includes("~")
    ) {
        alert("Surname must not contain numbers or special characters");
        return;
    }

    if (firstName === "") {
        alert("Kindly enter your first name");
        return;
    }
    if (firstName.length < 2 || firstName.length > 30) {
        alert("First name is either too short or too long");
        return;
    }
    if (
        firstName.includes("0") ||
        firstName.includes("1") ||
        firstName.includes("2") ||
        firstName.includes("3") ||
        firstName.includes("4") ||
        firstName.includes("5") ||
        firstName.includes("6") ||
        firstName.includes("7") ||
        firstName.includes("8") ||
        firstName.includes("9") ||
        firstName.includes("!") ||
        firstName.includes("@") ||
        firstName.includes("#") ||
        firstName.includes("$") ||
        firstName.includes("%") ||
        firstName.includes("^") ||
        firstName.includes("&") ||
        firstName.includes("*") ||
        firstName.includes(")") ||
        firstName.includes("_") ||
        firstName.includes("-") ||
        firstName.includes("<") ||
        firstName.includes(">") ||
        firstName.includes(".") ||
        firstName.includes("+") ||
        firstName.includes("=") ||
        firstName.includes("|") ||
        firstName.includes("\\") ||
        firstName.includes("/") ||
        firstName.includes("`") ||
        firstName.includes("~")
    ) {
        alert("First name must not contain numbers or special characters");
        return;
    }

    // if (otherNames === "") {
    //     alert("Kindly enter your other names");
    //     return;
    // }

    // if (otherNames.length < 2 || otherNames.length > 30) {
    //     alert("Other names are either too short or too long");
    //     return;
    // }

    if (
        otherNames.includes("0") ||
        otherNames.includes("1") ||
        otherNames.includes("2") ||
        otherNames.includes("3") ||
        otherNames.includes("4") ||
        otherNames.includes("5") ||
        otherNames.includes("6") ||
        otherNames.includes("7") ||
        otherNames.includes("8") ||
        otherNames.includes("9") ||
        otherNames.includes("!") ||
        otherNames.includes("@") ||
        otherNames.includes("#") ||
        otherNames.includes("$") ||
        otherNames.includes("%") ||
        otherNames.includes("^") ||
        otherNames.includes("&") ||
        otherNames.includes("*") ||
        otherNames.includes(")") ||
        otherNames.includes("_") ||
        otherNames.includes("-") ||
        otherNames.includes("<") ||
        otherNames.includes(">") ||
        otherNames.includes(".") ||
        otherNames.includes("+") ||
        otherNames.includes("=") ||
        otherNames.includes("|") ||
        otherNames.includes("\\") ||
        otherNames.includes("/") ||
        otherNames.includes("`") ||
        otherNames.includes("~")
    ) {
        alert("Other names must not contain numbers or special characters");
        return;
    }


    if (mobileNo === "") {
        alert("Kindly enter your mobile number");
        return;
    }
    if (mobileNo.length !== 11) {
        alert("Mobile number must be 11 digits long");
        return;
    }
    if (isNaN(mobileNo)) {
        alert("Mobile number must contain only numbers");
        return false;
    }
        

        if (!mobileNo.startsWith("0")) {
            alert("Mobile number must start with 0");
            return false;
        }


    
    if (address === "") {
        alert("Kindly enter your residential address");
        return;
    }
    if (address.length < 5 || address.length > 100) {
        alert("Address is either too short or too long");
        return;
    }

   if (!isNaN(address)) {
    alert("Address cannot be just numbers");
    return false;
}



    if (dateOfBirth === "") {
        alert("Kindly enter your date of birth");
        return false;
    }
    if (new Date(dateOfBirth) > new Date()) {
        alert("Date of Birth cannot be in the future");
        return false;
    }
     

   if (shopNumberInput.value === "") {
    alert("Kindly enter your shop number");
    return;
}



const randomNum = Math.floor(100000 + Math.random() * 900000);
const contributionCode = "CTR-" + randomNum;
document.getElementById("CONTRIBUTENUM").value = contributionCode;


const userData = {
    surname: document.getElementById("SURNAME").value.trim(),
    firstName: document.getElementById("FIRSTNAME").value.trim(),
    otherNames: document.getElementById("OTHERNAMES").value.trim(),
    gender: document.getElementById("GENDER").value,
    dob: document.getElementById("D.O.B").value,
    mobile: document.getElementById("NUMBER").value.trim(),
    address: document.getElementById("ADDRESS").value.trim(),
    origin: document.getElementById("ORIGIN").value,
    traderType: document.getElementById("TRADER").value,
    shopNumber: document.getElementById("SHOPNUM").value.trim(),
    contributionNumber: contributionCode,
    registrationDate: new Date().toLocaleString(),
};

// Save to localStorage
let contributors = localStorage.getItem("contributors");
if (contributors) {
    contributors = JSON.parse(contributors);
    contributors.push(userData);
} else {
    contributors = [userData];
}
localStorage.setItem("contributors", JSON.stringify(contributors));


alert(
    "Registration successful!\n" +
    userData.firstName + " " + userData.surname +
    ", your Contribution Number is: " + contributionCode
);


window.location.href = "Contributors.html";
return false; 




}

