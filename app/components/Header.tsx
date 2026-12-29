
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Internship", href: "#internship" },
  { label: "Contact", href: "#contact" },
];

export default function Header(): React.JSX.Element {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#110720]/85 backdrop-blur-md border-b border-white/10">
      <nav className="container mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between gap-6">

          {/* Personal Branding */}
          <Link
            href="#home"
            className="shrink-0 text-2xl font-bold text-white hover:text-purple-400 transition-colors"
          >
            Atheesh<span className="text-purple-400">.</span>
          </Link>

          {/* Navigation Links */}
          <ul className="flex items-center gap-6 overflow-x-auto list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  className="text-sm text-white/80 hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Resume Button */}
          <Link
            href="/resume.pdf"
            target="_blank"
            className="hidden md:inline-flex shrink-0 rounded-lg border border-purple-400 px-4 py-2 text-sm font-medium text-purple-300 hover:bg-purple-500 hover:text-white transition-all"
          >
            Resume ↗
          </Link>

        </div>
      </nav>
    </header>
  );
}
