class PortfolioNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== NAVIGATION ===== -->
      <nav>
        <div class="container">
          <a href="#home" class="logo">
            <img src="./public/logo.png" alt="Abdul Samad Logo">
          </a>

          <button class="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div class="links">
            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#skills">Skills</a>
            <a href="#certificates">Certifications</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div id="progress"></div>
      </nav>`;

    // Attach click toggle directly after rendering
    const menuBtn = this.querySelector(".menu-toggle");
    const navLinks = this.querySelector(".links");

    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.classList.toggle("open", isOpen);
      menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close menu when a link is tapped
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
}

customElements.define("portfolio-nav", PortfolioNav);