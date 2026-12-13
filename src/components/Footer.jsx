import logo from '../assets/logo.png';
import { CALENDLY_URL } from '../data/content';

export default function Footer({ onOpenLegal }) {
  return (
    <footer>
      <div className="ftop">
        <div>
          <div className="flogo"><img src={logo} alt="Bytee Media" /></div>
          <p className="ftag">Full-service video partner for brands that want results, not just views.</p>
        </div>
        <div className="fcols">
          <div className="fcol">
            <h4>Services</h4>
            <a href="#services">YouTube & Long-Form</a>
            <a href="#services">Short-Form & Reels</a>
            <a href="#services">Ad Creatives & VSLs</a>
            <a href="#services">Podcast Production</a>
          </div>
          <div className="fcol">
            <h4>Company</h4>
            <a href="#cases">Case Studies</a>
            <a href="#process">How It Works</a>
            <a href="#faq">FAQ</a>
            <a href={CALENDLY_URL}>Book a Call</a>
          </div>
          <div className="fcol">
            <h4>Legal</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenLegal('privacy'); }}>Privacy Policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenLegal('terms'); }}>Terms &amp; Conditions</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenLegal('refund'); }}>Refund Policy</a>
          </div>
        </div>
      </div>
      <div className="fbtm">
        <p>© 2025 Bytee Media. All rights reserved.</p>
        <div className="fsoc">
          <a href="http://linkedin.com">LinkedIn</a>
          <a href="http://twitter.com">Twitter / X</a>
          <a href="http://instagram.com">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
