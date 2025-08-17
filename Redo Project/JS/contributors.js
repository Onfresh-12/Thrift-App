
const contributorSelect = document.getElementById("CONTRIBUTOR");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const remarksInput = document.getElementById("remarks");
const contributionForm = document.querySelector("form");

function loadContributors() {
    const contributors = JSON.parse(localStorage.getItem("contributors")) || [];

    //for selecting contributors
    contributorSelect.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select Contributor";
    placeholder.disabled = true;
    placeholder.selected = true;
    contributorSelect.appendChild(placeholder);

    // for adding contributors
    contributors.forEach(contributor => {
        const option = document.createElement("option");
        option.value = contributor.contributionNumber; // use contribution number as value
        option.textContent = `${contributor.firstName} ${contributor.surname} (${contributor.traderType} - ${contributor.contributionNumber})`;
        contributorSelect.appendChild(option);
    });
}


contributionForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const contributors = JSON.parse(localStorage.getItem("contributors")) || [];
    const selectedId = contributorSelect.value;
    const selectedContributor = contributors.find(c => c.contributionNumber === selectedId);

    if (!selectedContributor) {
        alert("Please select a contributor.");
        return;
    }

    const amount = amountInput.value; 
    if (amount === "" || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    
    if (selectedContributor.traderType === "Shop Owner" && amount < 1000) {
        alert("Shop Owners must contribute at least ₦1000.");
        return;
    }

    if (selectedContributor.traderType === "Street Trader" && amount < 500) {
        alert("Street Traders must contribute at least ₦500.");
        return;
    }

    
    if (new Date(dateInput.value) > new Date()) {
        alert("Contribution date cannot be in the future.");
        return;
    }

    //  Save contribution to localStorage
    const newContribution = {
        contributorId: selectedContributor.contributionNumber,
        name: `${selectedContributor.firstName} ${selectedContributor.surname}`,
        traderType: selectedContributor.traderType,
        amount: amount,
        date: dateInput.value,
        remarks: remarksInput.value.trim(),
        recordedAt: new Date().toLocaleString()
    };

    let contributions = JSON.parse(localStorage.getItem("contributions")) || [];
    contributions.push(newContribution);
    localStorage.setItem("contributions", JSON.stringify(contributions));

    alert(`✅ Contribution of ₦${amount} recorded for ${selectedContributor.firstName} ${selectedContributor.surname}`);


     window.location.href = "Dashboard.html";
});

document.addEventListener("DOMContentLoaded", loadContributors);
