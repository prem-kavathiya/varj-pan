import React from "react";
import "./c.css";

export default function C() {
  return (
    <section className="contact-section">
      <div className="contact-card">
        <h1 className="contact-title">Contact Vraj Pan Center</h1>

        <p className="contact-text">
          You can reach us directly by tapping a number to call, or tapping the
          email address to send a message.
        </p>

        <div className="contact-block">
          <h2 className="contact-subtitle">Phone</h2>

          <div className="contact-item">
            <span className="contact-label">Varj Soliya</span>
            <a href="tel:7096835901" className="contact-link">
              7096835901
            </a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Kirit Soliya</span>
            <a href="tel:7096873678" className="contact-link">
              7096873678
            </a>
          </div>
        </div>

        <div className="contact-block">
          <h2 className="contact-subtitle">Email</h2>

          <div className="contact-item">
            <span className="contact-label">Mail Varj</span>
            <a
              href="mailto:vrajsoliyal122@gmail.com"
              className="contact-link"
            >
              vrajsoliyal122@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-block">
          <h2 className="contact-subtitle">Location</h2>
          <a
            href="https://maps.app.goo.gl/3LVTKAbnuf1FQEPd7"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link contact-location"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
