import { Download, Github, Linkedin, Mail } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import { profile } from "../data/profile.js";

const actions = [
  { label: "Email Me", href: profile.email, icon: Mail },
  { label: "GitHub", href: profile.github, icon: Github, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
  { label: "Download CV", href: profile.cv, icon: Download },
];

function Contact() {
  return (
    <section id="contact" className="section-shell pb-16">
      <div className="rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(52,211,238,0.12),rgba(255,255,255,0.035)_45%,rgba(167,139,250,0.08))] p-6 md:p-9">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Build Decision-Ready Analytics"
          description="Open to data analytics, fintech analytics, healthcare analytics, manufacturing analytics, and AI automation opportunities."
        />
        <div className="flex flex-wrap gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noreferrer" : undefined}
                className="btn-secondary"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {action.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
