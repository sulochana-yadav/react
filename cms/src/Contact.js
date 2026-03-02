// function Contact() {
//   return (
//     <div className="contact_page">
//       <h1>Contact Us</h1>
//       <p>Email: sulochana@gmail.com</p>
//       <p>Phone: 8688294502</p>
//     <div className="social_links">
//       <a href="#">Facebook</a>
//       <a href="#">Instagram</a>
//       <a href="#">Twitter</a>
//     </div>
//   </div>
//   );
// }

// export default Contact;
import React from "react";
import "./Contact.css"; // make sure to style it

function Contact() {
  return (
    <div className="contact_page">
      <h1>Contact Us</h1>

      <div className="contact_info">
        <p><strong>Email:</strong> sulochana@gmail.com</p>
        <p><strong>Phone:</strong> 8688294502</p>
        <p><strong>Address:</strong> 123 Coffee Street, Bangalore, India</p>
      </div>

      <div className="social_links">
        <h3>Follow Us</h3>
        <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
      </div>

      <div className="contact_form">
        <h3>Send us a message</h3>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <div className="map">
        <h3>Our Location</h3>
        <iframe
          title="location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31111.111111!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670!2sBangalore!5e0!3m2!1sen!2sin!4v1671234567890"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
