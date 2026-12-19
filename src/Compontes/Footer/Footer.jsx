import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import styles from "./Footer.module.css";

const socialLinks = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Instagram", icon: FaInstagram },
  { label: "X", icon: FaXTwitter },
  { label: "YouTube", icon: FaYoutube },
];

const footerLinks = [
  "Audio Description",
  "Help Centre",
  "Gift Cards",
  "Media Centre",
  "Investor Relations",
  "Jobs",
  "Terms of Use",
  "Privacy",
  "Legal Notices",
  "Cookie Preferences",
  "Corporate Information",
  "Contact Us",
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.socialLinks}>
          {socialLinks.map(({ label, icon: Icon }) => (
            <a
              key={label}
              className={styles.socialLink}
              href="#"
              aria-label={label}>
              <Icon />
            </a>
          ))}
        </div>

        <nav className={styles.linkGrid} aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a key={link} className={styles.footerLink} href="#">
              {link}
            </a>
          ))}
        </nav>

        <p className={styles.copyright}>
          &copy; 1997-{new Date().getFullYear()} Netflix, Inc.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
