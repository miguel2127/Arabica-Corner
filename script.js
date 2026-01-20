const toggleMenu = document.querySelector(".toggle_menu"); 
const headerNav = document.querySelector(".header_nav"); 
const headersign = document.querySelector(".header_Signing"); 
const backdrop = document.querySelector(".backdrop"); 

toggleMenu.addEventListener("click", () => {
    toggleMenu.classList.toggle("open");
    headerNav.classList.toggle("open");
    headerNav.classList.toggle("open");
    backdrop.classList.toggle("open");

});

const tabs = document.querySelectorAll(".tab_btn");
const contents = document.querySelectorAll(".tab_content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});
