import { Mail } from "lucide-react";

interface SocialLinksProps {
  github?: string;
  linkedin?: string;
  email?: string;
}

const SocialLinks = ({ github, linkedin, email }: SocialLinksProps) => {
  const linkClass =
    "flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] text-sm font-bold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-500";

  return (
    <div className="flex items-center gap-3">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={linkClass}
        >
          GH
        </a>
      )}

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={linkClass}
        >
          in
        </a>
      )}

      {email && (
        <a href={`mailto:${email}`} aria-label="Email" className={linkClass}>
          <Mail size={19} />
        </a>
      )}
    </div>
  );
};

export default SocialLinks;
