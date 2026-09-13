const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".primary-navigation");
const navigationLinks = document.querySelectorAll(".primary-navigation a");
const yearElement = document.querySelector("#current-year");


/* Updates the year in the footer */

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


