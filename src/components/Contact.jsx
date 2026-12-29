import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Mail, Send, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | fallback
  const [errorMessage, setErrorMessage] = useState('');

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    // Strategy 1: EmailJS (Direct SMTP/API Email Delivery)
    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_email: personalInfo.socials.email
          },
          publicKey
        );

        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 }
        });
        return;
      } catch (err) {
        console.error('EmailJS Submission Error:', err);
      }
    }

    // Web3Forms uses a public form identifier supplied at build time.
    if (!import.meta.env.VITE_WEB3FORMS_KEY) {
      setStatus('error');
      setErrorMessage('Please email me directly at ' + personalInfo.socials.email);
      return;
    }
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          to: personalInfo.socials.email
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 }
        });
        return;
      }
    } catch (relayErr) {
      console.warn('SMTP Relay attempt failed, checking fallback:', relayErr);
    }

    // If both direct delivery channels encountered network blocks
    setStatus('error');
    setErrorMessage(
      'Unable to transmit message automatically at this moment. Please check your connection or reach out directly at ' + personalInfo.socials.email
    );
  };

  return (
    <section id="contact" className="section-wrapper contact-section" aria-label="Contact & Freelance Inquiries">
      <div className="section-header">
        <div className="section-num-tag">07 // INQUIRY</div>
        <h2 className="section-title">LET'S CONNECT</h2>
        <p className="section-lead">
          Have an exciting project, freelance opportunity, or technical collaboration? Send a message.
        </p>
      </div>

      <div className="contact-grid-layout">
        {/* Contact Information & Channels */}
        <div className="contact-info-panel">
          <div className="contact-statement">
            <h3 className="statement-heading">Available for freelance &amp; collaborative builds.</h3>
            <p className="statement-desc">
              Whether you are looking to build a high-converting web platform, a custom admin portal, or explore 3D web interactions, my inbox is open.
            </p>
          </div>

          <div className="contact-channels-list">
            <a
              href={`mailto:${personalInfo.socials.email}`}
              className="channel-card"
              aria-label="Direct Email"
            >
              <div className="channel-icon-box">
                <Mail size={20} />
              </div>
              <div className="channel-meta">
                <span className="channel-label">DIRECT EMAIL</span>
                <span className="channel-value">{personalInfo.socials.email}</span>
              </div>
            </a>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
              aria-label="LinkedIn Profile"
            >
              <div className="channel-icon-box">
                <LinkedinIcon size={20} />
              </div>
              <div className="channel-meta">
                <span className="channel-label">LINKEDIN</span>
                <span className="channel-value">linkedin.com/in/aryaveer-lohia-91b535310</span>
              </div>
            </a>

            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
              aria-label="GitHub Profile"
            >
              <div className="channel-icon-box">
                <GithubIcon size={20} />
              </div>
              <div className="channel-meta">
                <span className="channel-label">GITHUB</span>
                <span className="channel-value">github.com/Aryaveer-lohia</span>
              </div>
            </a>
          </div>

          <div className="contact-location-note">
            <span className="dot-live"></span>
            <span>Based in Dehradun &amp; Gurugram, India • Working Worldwide</span>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-panel">
          <form className="contact-real-form" onSubmit={handleSubmit}>
            <div className="form-field-group">
              <label htmlFor="name" className="field-label">YOUR NAME *</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="field-input"
                required
              />
            </div>

            <div className="form-field-group">
              <label htmlFor="email" className="field-label">YOUR EMAIL ADDRESS *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="field-input"
                required
              />
            </div>

            <div className="form-field-group">
              <label htmlFor="message" className="field-label">PROJECT BRIEF OR MESSAGE *</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, and goals..."
                className="field-textarea"
                required
              />
            </div>

            {/* Status Feedback Messages */}
            {status === 'success' && (
              <div className="form-alert success">
                <CheckCircle size={18} />
                <span>Thank you! Your message was delivered successfully. I will get back to you shortly.</span>
              </div>
            )}

            {status === 'fallback' && (
              <div className="form-alert info">
                <CheckCircle size={18} />
                <span>Opened your mail client with your prefilled message for direct transmission to Aryaveer!</span>
              </div>
            )}

            {status === 'error' && (
              <div className="form-alert error">
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-submit-contact"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={18} className="spinner-icon" />
                  <span>TRANSMITTING...</span>
                </>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
