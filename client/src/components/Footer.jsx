
import {
  ArrowUpRight,
//   Instagram,
  Globe,
  Mail,
} from "lucide-react";
import "./Footer.css";

const footerLinks = [
  { label: "Explore", href: "#destinations" },
  { label: "Updates", href: "#updates" },
  { label: "Stories", href: "#stories" },
  { label: "Sign in", href: "/login" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-area">
          <a className="brand footer-brand" href="#home" aria-label="NOCK home">
            nock<span>.</span>
          </a>

          <p>Find places. Know more. Travel well.</p>

          <div className="footer-socials" aria-label="Social media">
            <a href="https://instagram.com/" aria-label="Instagram">
              <Globe size={17} strokeWidth={1.7} />
            </a>
            <a href="https://facebook.com/" aria-label="Facebook">
              <Globe size={17} strokeWidth={1.7} />
            </a>
            <a href="mailto:hello@nock.travel" aria-label="Email NOCK">
              <Mail size={17} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
              <ArrowUpRight size={13} strokeWidth={1.7} />
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {year} NOCK. All rights reserved.</p>
        <p>Made for curious travellers.</p>
      </div>
    </footer>
  );
}

export default Footer;
