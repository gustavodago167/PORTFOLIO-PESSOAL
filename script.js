// Botão "Ver meus projetos" com offset do header
const exploreBtn = document.getElementById("explore-btn");
const projectsSection = document.getElementById("projects");
const headerHeight = document.querySelector("header").offsetHeight;

exploreBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const elementPosition = projectsSection.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth"
  });
});

// Menu hambúrguer
const toggle = document.getElementById("menu-toggle");
const navList = document.querySelector("nav ul");
toggle.addEventListener("click", () => {
  navList.classList.toggle("active");
});
