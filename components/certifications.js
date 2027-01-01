class PortfolioCertifications extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== CERTIFICATIONS ===== -->
      <section id="certificates">
        <p class="label">CREDENTIALS</p>
        <h2>Certifications &amp; <span class="red">Achievements</span></h2>
        <div class="certs">

          <div class="cert">
            <div class="cert-img"><img src="./public/cert2.jpg" alt="Hackathon Participation certificate"></div>
            <div class="cert-info">
              <h3>Hackathon Participation</h3>
              <p>NED University &middot; 2026</p>
              <a href="./public/cert2.jpg">View Certificate</a>
            </div>
          </div>

          <div class="cert">
            <div class="cert-img"><img src="./public/cert1.jpg" alt="Python for Everybody certificate"></div>
            <div class="cert-info">
              <h3>Python for Everybody</h3>
              <p>Coursera &middot; 2026</p>
              <a href="./public/cert1.jpg">View Certificate</a>
            </div>
          </div>

           <div class="cert">
            <div class="cert-img"><img src="./public/cert3.jpg" alt="Introduction to Microprocessors"></div>
            <div class="cert-info">
              <h3>Introduction to Microprocessors</h3>
              <p>Coursera &middot; 2026</p>
              <a href="./public/cert3.jpg">View Certificate</a>
            </div>
          </div>

        </div>

        <!-- Pop-up window for the certificate -->
        <dialog class="popup">
          <button type="button" aria-label="Close">&times;</button>
          <img src="" alt="">
        </dialog>
      </section>`;

    const popup = this.querySelector(".popup");
    const bigImage = popup.querySelector("img");

    this.querySelectorAll(".cert").forEach((card) => {
      const small = card.querySelector(".cert-img img");

      const open = async (event) => {
        event.preventDefault();               // stay on the same page
        bigImage.src = small.src;
        bigImage.alt = small.alt;
        await bigImage.decode();
        popup.showModal();

        // Grow from the small picture to the centre of the screen
        const from = small.getBoundingClientRect();
        const to = popup.getBoundingClientRect();
        const x = from.left + from.width / 2 - (to.left + to.width / 2);
        const y = from.top + from.height / 2 - (to.top + to.height / 2);
        popup.animate(
          [
            { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`, opacity: 0.3 },
            { transform: "none", opacity: 1 }
          ],
          { duration: 450, easing: "ease-out" }
        );
      };

      card.querySelector("a").addEventListener("click", open);
      small.addEventListener("click", open);
    });

    // Click anywhere to close (the Esc key also works)
    popup.addEventListener("click", () => popup.close());
  }
}

customElements.define("portfolio-certifications", PortfolioCertifications);