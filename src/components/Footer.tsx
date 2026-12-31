import { Github, Linkedin } from "lucide-react";
import BackToTopLink from "@/components/BackToTopLink";
import FooterNav from "@/components/FooterNav";

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-24 sm:pb-16 border-t border-theme overflow-hidden surface-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <div className="reveal-scale select-none pointer-events-none">
          <p className="footer-wordmark font-display font-extrabold uppercase">
            TARIQ JAMEEL
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <FooterNav />
        </div>
        <div className="mt-8 pt-6 border-t border-theme flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sub">
          <p>© {new Date().getFullYear()} Tariq Jameel. Crafted with precision.</p>
          <div className="flex items-center gap-6">
            <BackToTopLink />
            <a
              href="https://github.com/tariq-jameel-2024"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-main transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/tariq-jameel-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-main transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
