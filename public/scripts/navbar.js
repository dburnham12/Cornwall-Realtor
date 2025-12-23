//Toggling between hidden and show, used to display the dropdown menu in the navbar when the toggle button is clicked
//https://www.w3schools.com/howto/howto_js_toggle_hide_show.asp
const navbarToggle = document.getElementById("navbar-toggle");
const navbarDropdown = document.getElementById("dropdown-menu");

navbarToggle.addEventListener("click", () => {
    if (navbarDropdown.className === "dropdown-menu") navbarDropdown.className += " show-dropdown";
    else navbarDropdown.className = "dropdown-menu";
});

//How to use media queries in js, used to make sure the menu is closed when resizing to a larger screen resolution
//https://www.w3schools.com/howto/howto_js_media_queries.asp#:~:text=Using%20Media%20Queries%20With%20JavaScript&text=The%20window.,%2Dwidth%2C%20orientation%2C%20etc.
const mediaQuery = window.matchMedia("(max-width: 600px)");
mediaQuery.addEventListener("change", function () {
    if (mediaQuery.matches) navbarDropdown.className = "dropdown-menu";
});
