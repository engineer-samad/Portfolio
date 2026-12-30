class PortfolioAbout extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== ABOUT ===== -->
      <section id="about">
        <p class="label">ABOUT ME</p>
        <h2>Where Engineering Meets <span class="red">Intelligence</span></h2>
        <div class="grid-2">
          <div class="grey">
            <p>I'm studying B.E. Computer and Information Systems Engineering at NED University of Engineering and Technology. My interests are artificial intelligence, machine learning, embedded systems, robotics, digital signal processing and IoT.</p>
            <br>
            <p>I program in C/C++ and Python, and I learn best by building practical projects, from a record management system in C to machine sound analysis with Python.</p>
          </div>
          <div class="stats">
            <div class="card"><b>3</b>Featured Projects</div>
            <div class="card"><b>3</b>Programming Languages</div>
            <div class="card"><b>6</b>Areas of Interest</div>
            <div class="card"><b>CIS</b>NED University</div>
          </div>
        </div>
      </section>`;
  }
}

customElements.define("portfolio-about", PortfolioAbout);
