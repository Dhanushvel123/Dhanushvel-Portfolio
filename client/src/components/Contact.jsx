import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { useSite } from "../context/SiteContext.jsx";

const initial = { name: "", email: "", subject: "", message: "", company: "" };

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email address";
  if (values.message.trim().length < 10) errors.message = "Write at least 10 characters";
  return errors;
};

export default function Contact() {
    const profile = useSite();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const onChange = (event) =>
    setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    // Bots fill the hidden field; pretend success and send nothing.
    if (values.company) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
              {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim() || "New message from your portfolio",
          message: values.message.trim(),
          time: new Date().toLocaleString("en-IN"),
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      setValues(initial);
       } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Get in touch</h2>
          <p className="section-lead">
            Have a project or a role in mind? Send a message and I will reply by email.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>
              <span className="contact-icon"><FiMail /></span> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <span className="contact-icon"><FiPhone /></span> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-icon"><FiLinkedin /></span> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact-icon"><FiGithub /></span> GitHub
            </a>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="form-row">
              <div className="field">
               <label htmlFor="name" className="req">Name</label>
               <input id="name" name="name" value={values.name} onChange={onChange} autoComplete="name" aria-required="true" />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="email" className="req">Email</label>
                <input id="email" name="email" type="email" value={values.email} onChange={onChange} autoComplete="email" aria-required="true" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject (optional)</label>
              <input id="subject" name="subject" value={values.subject} onChange={onChange} />
            </div>

            <div className="field">
             <label htmlFor="message" className="req">Message</label>
  <textarea id="message" name="message" value={values.message} onChange={onChange} aria-required="true" />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
            </div>

            {status === "success" && (
              <p className="notice notice-success" role="status">
                Message sent. I will get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="notice notice-error" role="alert">
                The message could not be sent. Email me directly at {profile.email}.
              </p>
            )}

            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}