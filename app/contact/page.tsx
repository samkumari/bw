'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [stage,setStage] = useState(1);
  return (
    <main>
      <section className="page-hero"><span className="eyebrow">Contact and demo booking</span><h1>Let&apos;s Create Something Meaningful Together.</h1></section>
      <section className="content-section contact-layout">
        <div><h2>BridgeWay</h2><p>Share a few details and the team can help plan a future-ready learning experience.</p><p><strong>Email</strong><br/><a href="mailto:bridgewayy4@gmail.com">bridgewayy4@gmail.com</a></p><p><strong>Phone</strong><br/><a href="tel:+917093634108">+91 70936 34108</a><br/><a href="tel:+919398723520">+91 93987 23520</a></p><p><strong>Location</strong><br/>Hyderabad, Telangana, India</p><p><a href="https://www.linkedin.com/company/bridgewayy/" target="_blank" rel="noreferrer">Visit BridgeWay on LinkedIn</a></p></div>
        <form name="institution-demo" method="POST" action="/thanks.html" data-netlify="true">
          <input type="hidden" name="form-name" value="institution-demo"/>
          {stage === 1 ? (
            <>
              <div className="form-grid"><label>Full name<input name="name" required/></label><label>Organization or institution<input name="organization" required/></label></div>
              <div className="form-grid"><label>Email<input name="email" type="email" required/></label><label>Phone number<input name="phone" type="tel" required/></label></div>
              <button className="button" type="button" onClick={() => setStage(2)}>Continue</button>
            </>
          ) : (
            <>
              <div className="form-grid"><label>Program of interest<select name="program" required><option value="">Select a program</option><option>Agentic AI Creators</option><option>Creative Inventors Lab</option><option>Speak Up and Lead</option><option>Entrepreneurship Studio</option></select></label><label>Number of participants<input name="participants" type="number" min="1" required/></label></div>
              <label>Preferred date<input name="date" type="date"/></label>
              <label>Additional requirements<textarea name="requirements"/></label>
              <div className="button-row"><button className="button button-secondary" type="button" onClick={() => setStage(1)}>Back</button><button className="button" type="submit">Send enquiry</button></div>
            </>
          )}
          <p className="form-privacy">By submitting this form, you agree that BridgeWay may use these details to respond to your enquiry. Please do not include sensitive personal information.</p>
        </form>
      </section>
    </main>
  );
}
