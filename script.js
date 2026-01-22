const sections = document.querySelectorAll("section"); 
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/* Name Typewriter Effect */
const nameText = "Manoj V";
let i = 0;
const speed = 120;
const target = document.getElementById("type-name");

function typeName() {
  if (i < nameText.length) {
    target.textContent += nameText.charAt(i);
    i++;
    setTimeout(typeName, speed);
  }
}
window.addEventListener("load", typeName);

