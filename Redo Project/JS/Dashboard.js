
const totalTradersEl = document.getElementById("totalTraders");
const totalAmountEl = document.getElementById("totalAmount");
const totalContributorsEl = document.getElementById("totalContributors");
const totalCollectedEl = document.getElementById("totalCollected");


function loadDashboard() {
    // Get data from localStorage
    // If no data, it should be empty arrays
    const contributors = JSON.parse(localStorage.getItem("contributors")) || [];
    const contributions = JSON.parse(localStorage.getItem("contributions")) || [];

    // 1. Total number of traders 
    totalTradersEl.textContent = contributors.length;

    // 2. Total amount contributed 
    let totalAmount = 0;
    contributions.forEach(item => {
        totalAmount += Number(item.amount) || 0;
    });
    totalAmountEl.textContent = "₦" + totalAmount.toLocaleString();

    // 3. Total number of traders that contributed 
    const uniqueContributors = new Set(contributions.map(item => item.contributorId));
    totalContributorsEl.textContent = uniqueContributors.size;

    // 4. Total traders that collected
    totalCollectedEl.textContent = 0;
}

document.addEventListener("DOMContentLoaded", loadDashboard);
