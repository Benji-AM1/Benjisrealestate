export const ContactPage = () => (
  <div className="page">
    <h1>Contact Us</h1>
    <div className="grid-two">
      <form className="contact-form">
        <input placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input placeholder="Phone" />
        <textarea placeholder="How can we help?" required />
        <button type="button">Send Message</button>
      </form>
      <div>
        <iframe title="office-map" src="https://www.google.com/maps?q=Accra%20Mall&output=embed" loading="lazy" />
        <p>Phone: +233 24 123 4567</p><p>Email: hello@benjisestate.com</p>
        <p>Social: Facebook · Instagram · LinkedIn</p>
      </div>
    </div>
  </div>
);
