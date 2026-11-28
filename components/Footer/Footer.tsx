
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#" className="logo">
          nova<span>.</span>
        </a>

        <p>Independent thinking. Creative solutions.</p>

        <a href="#contact" className="footer-cta">
          Start a project <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="footer-bottom">
        <small>© 2026 NOVA Studio. All rights reserved.</small>
        <a href="#">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
