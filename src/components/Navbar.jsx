import portfolio from "@/data/portfolio.json";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

export default function Navbar() {
  const { resume_url } = portfolio.personal_info;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95">
      <nav className="mx-auto flex max-w-3xl items-center justify-end px-6 py-4">
        <div className="flex items-center gap-3 sm:gap-5">
          <ul className="flex items-center gap-3 sm:gap-5">
            {links.map(({ href, label }) => (
              <li key={href} className={label === "About" ? "hidden sm:block" : undefined}>
                <a
                  href={href}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                Resume
              </a>
            </li>
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
