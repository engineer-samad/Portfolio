class PortfolioContact extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- ===== CONTACT ===== -->
      <section id="contact">
        <div class="contact-copy">
          <p class="label">GET IN TOUCH</p>
          <h2>Let's Build Something <span class="red">Useful</span></h2>
          <a class="button main contact-cta" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=samadjamali2007@gmail.com" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">&#9993;</span> Contact me on Gmail
          </a>
        </div>
        <form class="card contact-form" action="https://forms.gle/cLR4fjgdvKtZHpbs8" method="POST">
          <input name="name" placeholder="Your name" aria-label="Your name" required>
          <input name="email" type="email" placeholder="Your email" aria-label="Your email" required>
          <input name="subject" placeholder="Subject" aria-label="Subject" required>
          <textarea name="message" rows="5" placeholder="Message" aria-label="Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>`;
  }
}

customElements.define("portfolio-contact", PortfolioContact);
