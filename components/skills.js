class PortfolioSkills extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== SKILLS (copy one line to add a skill) ===== -->
      <section id="skills">
        <p class="label">EXPERTISE</p>
        <h2>Skills I'm <span class="red">Building</span></h2>
        <div class="grid-4 center">
          <div class="card"><div class="icon">&lt;/&gt;</div><h3>C/C++</h3><p class="grey">Programming</p></div>
          <div class="card"><div class="icon">&lt;/&gt;</div><h3>Python</h3><p class="grey">Programming</p></div>
          <div class="card"><div class="icon">&#9881;</div><h3>Machine Learning</h3><p class="grey">Artificial Intelligence</p></div>
          <div class="card"><div class="icon">&#9881;</div><h3>Scikit-learn</h3><p class="grey">Artificial Intelligence</p></div>
          <div class="card"><div class="icon">&#8767;</div><h3>Signal Processing</h3><p class="grey">Digital Signals</p></div>
          <div class="card"><div class="icon">&#9834;</div><h3>Audio Processing</h3><p class="grey">Signals</p></div>
          <div class="card"><div class="icon">&#9906;</div><h3>Git &amp; GitHub</h3><p class="grey">Tools</p></div>
          <div class="card"><div class="icon">&#9654;</div><h3>Streamlit</h3><p class="grey">Tools</p></div>
        </div>
        <p class="center" style="margin-top: 25px">
          <span class="pill">AI Fundamentals</span>
          <span class="pill">VS Code</span>
          <span class="pill">Embedded Systems</span>
          <span class="pill">Robotics</span>
          <span class="pill">IoT</span>
        </p>
      </section>`;
  }
}

customElements.define("portfolio-skills", PortfolioSkills);
