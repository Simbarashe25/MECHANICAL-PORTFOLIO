import { Linkedin, Github, Mail } from 'lucide-react'

export function Footer() {
  const footerLinks = [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/simbarashe',
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      href: 'https://github.com/simbarashe',
      icon: Github,
    },
    {
      name: 'Email',
      href: 'mailto:joworingosimbarashe6@gmail.com',
      icon: Mail,
    },
  ]

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Footer Links */}
          <div className="flex items-center gap-8">
            {footerLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.name}</span>
                </a>
              )
            })}
          </div>

          <div className="h-px w-full max-w-md bg-slate-700" />

          {/* Copyright */}
          <p className="font-mono text-xs text-slate-500 text-center">
            © 2025 Simbarashe Joworingo. <br />
            Built with Next.js, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
