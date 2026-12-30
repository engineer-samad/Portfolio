class PortfolioHero extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== HERO ===== -->
      <section id="home" class="hero">
        <div class="hero-text">
          <p class="grey">ASPIRING AI ENGINEER | CIS STUDENT</p>
          <h1>Hello, I'm<br><span class="red">Abdul Samad.</span></h1>
          <p class="grey">I'm a Computer and Information Systems Engineering student at NED University, interested in Artificial Intelligence, Embedded Systems, and Robotics. I enjoy learning new technologies and developing practical engineering projects.</p>
          <a class="button main" href="#projects">Explore My Work</a>
          <!-- Put resume.pdf next to this file -->
          <a class="button" href="public/Resume.pdf" download>Download Resume</a>
        
        </div>
        <div style="flex: 1 1 280px">
          <!-- To add your photo, replace the words "Your photo" with: <img src="public/photo.jpg" alt="Abdul Samad"> -->
          <img class="photo" src="public/samad-web.jpg" alt="Abdul Samad" style="display: block; width: 300px; height: 300px; border-radius: 50%; object-fit: cover; object-position: top; border: 4px solid #d9000d; margin: auto;">
        </div>
      </section>`;
  }
}

customElements.define("portfolio-hero", PortfolioHero);
