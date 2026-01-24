const toggleMenu = document.querySelector(".toggle_menu"); 
const headerNav = document.querySelector(".header_nav"); 
const backdrop = document.querySelector(".backdrop"); 

toggleMenu.addEventListener("click", () => {
    toggleMenu.classList.toggle("open");
    headerNav.classList.toggle("open");
    backdrop.classList.toggle("open");

});

backdrop.addEventListener("click", () => {
  toggle.classList.remove("open");
  nav.classList.remove("open");
  backdrop.classList.remove("open");
});

const tabButtons = document.querySelectorAll(".tab_btn");
const tabContents = document.querySelectorAll(".tab_content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    tabButtons.forEach(btn => btn.classList.remove("active"));

    tabContents.forEach(content => content.classList.remove("active"));

    button.classList.add("active");

    const target = button.dataset.tab;
    document.getElementById(target).classList.add("active");
  });
});