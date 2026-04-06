import "./Contact.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { FaGithub, FaLinkedin, FaUser, FaEnvelope } from "react-icons/fa";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 VALIDATION
    if (!form.name || !form.email || !form.message) {
      toast.warning("Please fill all fields ⚠️");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        toast.success("Message sent successfully 📩");

        // RESET FORM
        setForm({
          name: "",
          email: "",
          message: ""
        });
      } else {
        toast.error("Failed to send message ❌");
      }

    } catch (error) {
      console.error(error);
      toast.error("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container">

      <h1 className="contact-title">Contact Me</h1>

      <div className="contact-card">

        {/* 🔥 FORM */}
        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <FaUser />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <FaEnvelope />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          {/* 🔥 BUTTON WITH LOADING */}
          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

        {/* 🔥 SIDE INFO */}
        <div className="contact-info">

          <h2>Let's Connect</h2>

          <div className="icons">
            <a href="https://github.com/Krishna-darling" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </div>

          <p><strong>Email:</strong> achinnikrishna2003@gmail.com</p>
          <p><strong>Location:</strong> Kadapa, India</p>

        </div>

      </div>

    </div>
  );
}

export default Contact;