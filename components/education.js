class PortfolioEducation extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== EDUCATION ===== -->
      <section id="education">
        <p class="label">EDUCATION</p>
        <h2>My Academic <span class="red">Path</span></h2>
        <div class="card">
          <h3>B.E. Computer and Information Systems Engineering</h3>
          <p class="grey">NED University of Engineering and Technology, Pakistan</p>
          <p class="red">2026-2030</p>
        </div>
      </section>`;
  }
}

customElements.define("portfolio-education", PortfolioEducation);
