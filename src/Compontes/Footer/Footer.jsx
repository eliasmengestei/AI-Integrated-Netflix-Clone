import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import styles from "./Footer.module.css";

const socialLinks = [
  { label: "Facebook", icon: FaFacebookF, href: "https://www.facebook.com/netflix" },
  { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/netflix" },
  { label: "X", icon: FaXTwitter, href: "https://x.com/netflix" },
  { label: "YouTube", icon: FaYoutube, href: "https://www.youtube.com/@Netflix" },
];

const footerLinks = [
  ["Audio Description", "https://help.netflix.com/en/node/25079"],
  ["Help Centre", "https://help.netflix.com/"],
  ["Gift Cards", "https://help.netflix.com/en/node/32950"],
  ["Media Centre", "https://media.netflix.com/"],
  ["Investor Relations", "https://ir.netflix.net/"],
  ["Jobs", "https://jobs.netflix.com/"],
  ["Terms of Use", "https://help.netflix.com/legal/termsofuse"],
  ["Privacy", "https://help.netflix.com/legal/privacy"],
  ["Legal Notices", "https://help.netflix.com/legal/notices"],
  ["Cookie Preferences", "https://www.netflix.com/cookies"],
  ["Corporate Information", "https://help.netflix.com/en/node/134094"],
  ["Contact Us", "https://help.netflix.com/contactus"],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.socialLinks}>
          {socialLinks.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              className={styles.socialLink}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer">
              <Icon />
            </a>
          ))}
        </div>

        <nav className={styles.linkGrid} aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => (
            <a
              key={label}
              className={styles.footerLink}
              href={href}
              target="_blank"
              rel="noreferrer">
              {label}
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
