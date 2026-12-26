
import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    budget: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setStatus("Phone number must contain exactly 10 digits.");
      return;
    }

    if (!Number.isFinite(Number(form.budget)) || Number(form.budget) <= 0) {
      setStatus("Please enter a valid positive budget.");
      return;
    }

    const webhookURL = import.meta.env.VITE_MAKE_WEBHOOK_URL;

    if (!webhookURL) {
      setStatus("Webhook URL is missing. Please check your .env file.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(webhookURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          course: form.course,
          budget: Number(form.budget),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Webhook request failed.");
      }

      setStatus("Success! Your enquiry has been submitted.");
      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setStatus(
        "Unable to submit. Please check the webhook connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>ABC Coaching</h2>
        <a href="#enquiry">Enquire Now</a>
      </nav>

      <header className="hero">
        <p className="tag">LEARN • GROW • SUCCEED</p>
        <h1>
          Build Your Skills.
          <br />
          Shape Your Future.
        </h1>
        <p>
          Explore career-focused courses and take the next step in your
          learning journey.
        </p>
        <a className="hero-btn" href="#enquiry">
          Explore Courses
        </a>
      </header>

      <section className="courses">
        <h2>Our Popular Courses</h2>

        <div className="course-grid">
          <div className="course-card">Python Programming</div>
          <div className="course-card">Web Development</div>
          <div className="course-card">Data Analytics</div>
        </div>
      </section>

      <section className="form-section" id="enquiry">
        <h2>Start Your Learning Journey</h2>
        <p>
          Submit your enquiry and our team will get in touch with you.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="10-digit Phone Number"
            value={form.phone}
            onChange={handleChange}
            maxLength="10"
            required
          />

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            required
          >
            <option value="">Select Course</option>
            <option value="Python">Python</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Analytics">Data Analytics</option>
          </select>

          <input
            name="budget"
            type="number"
            min="1"
            placeholder="Your Budget (₹)"
            value={form.budget}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Tell us about your learning goals"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>

        {status && <p className="status">{status}</p>}
      </section>

      <footer>
        © 2026 ABC Coaching. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
