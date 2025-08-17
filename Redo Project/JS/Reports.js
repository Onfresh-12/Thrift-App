
const regTableBody = document.querySelector("#registrationReport tbody");
const contTableBody = document.querySelector("#contributionReport tbody");


function loadRegistrationReport() {
    const contributors = JSON.parse(localStorage.getItem("contributors")) || [];
    regTableBody.innerHTML = ""; // clear table

    contributors.forEach(function(contributor) {
        regTableBody.innerHTML += `
            <tr>
                <td>${contributor.contributionNumber}</td>
                <td>${contributor.firstName} ${contributor.surname}</td>
                <td>${contributor.mobile}</td>
                <td>${contributor.registrationDate}</td>
            </tr>
        `;
    });
}


function loadContributionReport() {
    const contributions = JSON.parse(localStorage.getItem("contributions")) || [];
    contTableBody.innerHTML = ""; 

    contributions.forEach(function(c) {
        contTableBody.innerHTML += `
            <tr>
                <td>${c.contributorId}</td>
                <td>${c.name}</td>
                <td>${c.amount}</td>
                <td>${c.date}</td>
            </tr>
        `;
    });
}

window.onload = function() {
    loadRegistrationReport();
    loadContributionReport();
};
