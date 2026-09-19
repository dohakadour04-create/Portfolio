const yearElement = document.querySelector("#current-year");

/* Updates the year in the footer */

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
