class PortfolioProjects extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== PROJECTS ===== -->
      <section id="projects">
        <p class="label">PORTFOLIO</p>
        <h2>Projects I've <span class="red">Built</span></h2>
        <div class="grid-2">
          <article class="card project">
            <!-- Replace the words with an img element pointing to ./public/sonicguard.png. -->
            <div class="shot"><img src="./public/Sonicguard.jpg" alt="SonicGuard AI"></div>
            <div class="info">
              <h3>SonicGuard AI</h3>
              <p class="grey">A Python-based machine sound anomaly detection application using Digital Signal Processing and Isolation Forest to identify unusual machine sounds.</p>
              <span class="pill">Python</span><span class="pill">DSP</span><span class="pill">Scikit-learn</span><span class="pill">Streamlit</span>
            </div>
          </article>
          <article class="card project">
            <div class="shot"><img src="./public/Studentmanagementsystem.jpeg" alt="Student Record Management System"></div>
            <div class="info">
              <h3>Student Record Management System</h3>
              <p class="grey">A group C programming project for managing student records through a menu-driven application.</p>
              <span class="pill">C</span><span class="pill">Structures</span><span class="pill">Functions</span>
              <p><a class="red" href="https://github.com/engineer-samad/Student-log-C.git" target="_blank">View Code</a></p>
            </div>
          </article>
          <article class="card project">
            <div class="shot"><img src="./public/CNC Part analyser.jpg" alt="CNC Part Analyser"></div>
            <div class="info">
              <h3>CNC Part Analyser</h3>
              <p class="grey">A Python-based application for analyzing CNC parts using image processing and machine learning techniques.</p>
              <span class="pill">Python</span><span class="pill">Scikit-learn</span><span class="pill">OpenCV</span>
              <p><a class="red" href="https://github.com/engineer-samad/cnc-part-analyzer.git" target="_blank">View Code</a></p>
            </div>
          </article>
        </div>
      </section>`;
  }
}

customElements.define("portfolio-projects", PortfolioProjects);
