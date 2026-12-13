import { useEffect } from 'react';
import logo from '../assets/logo.png';

function LegalPage({ id, open, onClose, title, children }) {
  return (
    <div className={`legal-page${open ? ' open' : ''}`} id={`legal-${id}`}>
      <div className="legal-header">
        <img src={logo} alt="Bytee Media" />
        <button className="legal-close" onClick={() => onClose(id)}>✕ Close</button>
      </div>
      <div className="legal-body">
        <h1>{title}</h1>
        <p className="last-updated">Last updated: January 1, 2025</p>
        {children}
      </div>
    </div>
  );
}

export default function LegalPages({ openPage, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && openPage) onClose(openPage);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openPage, onClose]);

  useEffect(() => {
    document.body.style.overflow = openPage ? 'hidden' : '';
  }, [openPage]);

  return (
    <>
      <LegalPage id="privacy" open={openPage === 'privacy'} onClose={onClose} title="Privacy Policy">
        <p>Bytee Media ("we", "our", or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit byteemedia.com or use our services.</p>
        <h2>1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li>Personal details you provide: name, email address, phone number, and business information submitted via contact forms or booking calls.</li>
          <li>Usage data: pages visited, time spent on site, browser type, and referring URLs, collected via analytics tools.</li>
          <li>Communication data: emails, messages, and feedback you send to us.</li>
        </ul>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To respond to your enquiries and provide our video production services.</li>
          <li>To send project updates, invoices, and service-related communications.</li>
          <li>To improve our website and service offerings through analytics.</li>
          <li>To send marketing communications where you have opted in.</li>
        </ul>
        <h2>3. Data Sharing</h2>
        <p>We do not sell, rent, or trade your personal data. We may share your information with trusted third-party tools (e.g., Calendly, Google Drive, payment processors) solely to provide our services. These parties are bound by their own privacy policies.</p>
        <h2>4. Data Retention</h2>
        <p>We retain your data for as long as necessary to deliver services and meet legal obligations. You may request deletion of your data at any time by contacting us at <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a>.</p>
        <h2>5. Cookies</h2>
        <p>Our website may use cookies to enhance your browsing experience and gather analytics. You can disable cookies in your browser settings at any time.</p>
        <h2>6. Your Rights</h2>
        <p>You have the right to access, correct, or delete any personal data we hold about you. Contact us at <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a> to exercise these rights.</p>
        <h2>7. Contact</h2>
        <p>For privacy-related questions, contact: <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a></p>
      </LegalPage>

      <LegalPage id="terms" open={openPage === 'terms'} onClose={onClose} title="Terms & Conditions">
        <p>By engaging Bytee Media for video production or content services, you agree to the following Terms &amp; Conditions. Please read them carefully before proceeding.</p>
        <h2>1. Services</h2>
        <p>Bytee Media provides video editing, scripting, thumbnail design, SEO optimisation, and content strategy services as agreed upon in your service agreement or invoice. Scope of work is defined per project or retainer package.</p>
        <h2>2. Payment</h2>
        <ul>
          <li>Payment is required upfront or as outlined in the agreed payment schedule.</li>
          <li>Late payments may result in paused services until outstanding balances are cleared.</li>
          <li>All prices are in USD unless stated otherwise.</li>
        </ul>
        <h2>3. Revisions</h2>
        <p>Each project includes a defined number of revision rounds as stated in your package. Additional revisions beyond the agreed scope may incur extra charges.</p>
        <h2>4. Turnaround Times</h2>
        <p>Standard delivery is 3–5 business days per video. Rush delivery options are available upon request. Timelines begin from the date raw footage or assets are received.</p>
        <h2>5. Client Responsibilities</h2>
        <ul>
          <li>You are responsible for providing all raw footage, assets, and branding materials in a timely manner.</li>
          <li>You confirm that you have the rights to all materials submitted to us.</li>
        </ul>
        <h2>6. Intellectual Property</h2>
        <p>Upon full payment, all final edited content belongs to you. Bytee Media retains the right to display work in its portfolio unless a separate NDA or white-label agreement is in place.</p>
        <h2>7. Limitation of Liability</h2>
        <p>Bytee Media's liability is limited to the value of the services rendered. We are not liable for indirect or consequential losses arising from the use of our content.</p>
        <h2>8. Governing Law</h2>
        <p>These Terms are governed by applicable international commercial law. Disputes will be resolved through good-faith negotiation, or binding arbitration if necessary.</p>
        <h2>9. Contact</h2>
        <p>Questions? Email us at <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a></p>
      </LegalPage>

      <LegalPage id="refund" open={openPage === 'refund'} onClose={onClose} title="Refund Policy">
        <p>At Bytee Media, we are committed to delivering high-quality video production services. Please read our refund policy carefully before placing an order.</p>
        <h2>1. General Policy</h2>
        <p>Due to the nature of our digital services, all payments are non-refundable once work has commenced. This is because our team begins allocating time, resources, and creative work immediately upon project confirmation.</p>
        <h2>2. Eligibility for Refund</h2>
        <p>A full or partial refund may be considered in the following circumstances:</p>
        <ul>
          <li>Bytee Media is unable to deliver the agreed service within a reasonable timeframe due to our own fault.</li>
          <li>Work has not yet commenced and a cancellation is requested within 24 hours of payment.</li>
          <li>A duplicate payment was made in error.</li>
        </ul>
        <h2>3. Non-Refundable Situations</h2>
        <ul>
          <li>Work has been completed and delivered.</li>
          <li>Client provided incorrect or insufficient raw materials causing delays.</li>
          <li>Dissatisfaction with the creative direction after approved revisions have been used.</li>
          <li>Change of mind after project commencement.</li>
        </ul>
        <h2>4. Revision Policy</h2>
        <p>We offer revision rounds as part of each package to ensure satisfaction. We encourage clients to utilise revision rounds before requesting a refund, as issues can typically be resolved through revisions.</p>
        <h2>5. How to Request a Refund</h2>
        <p>To request a refund, email <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a> with your order details and the reason for your request. All requests are reviewed within 3–5 business days.</p>
        <h2>6. Contact</h2>
        <p>For any questions regarding our refund policy, please contact: <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a></p>
      </LegalPage>
    </>
  );
}
