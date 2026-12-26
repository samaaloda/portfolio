import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons";
import TypingLine from "./TypingLine";
import RichText from "./RichText";
import portfolio from "@/data/portfolio.json";

const socialLinks = [
  {
    href: portfolio.personal_info.github,
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    href: portfolio.personal_info.linkedin,
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
  {
    href: `mailto:${portfolio.personal_info.email}`,
    label: "Email",
    icon: Mail,
  },
];

export default function Hero() {
  const { name, pronunciation, about, creative, typing, resume_url } =
    portfolio.personal_info;
  const { institution, degree, graduation_date, gpa } = portfolio.education;

  return (
    <section id="about" className="border-b border-border px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            pronounced {pronunciation}
          </p>
          <TypingLine phrases={typing} />
        </div>

        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-foreground/90">
          <RichText text={about} />
        </p>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
          <RichText text={creative} />
        </p>

        <p className="mt-6 text-sm text-muted">
          {institution} · {degree} · GPA {gpa} · {graduation_date}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href={resume_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Resume
          </a>
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
