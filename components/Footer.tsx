import { getImagePath } from "@/lib/getImagePath";

const links = [
  { label: "GITHUB", href: "https://github.com/Abhik-Ray" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/abhik-ray01/" },
  { label: "RESUME", href: getImagePath("/Abhik-Ray-Resume-FullStack-AI.pdf") },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-primary/40 bg-black px-4 py-8 font-mono text-sm md:px-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-gray-400">© {new Date().getFullYear()} Abhik Ray</p>
        <nav aria-label="Social links" className="flex gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-yellow-400 transition-colors"
            >
              [{link.label}]
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
