import { Link } from "wouter";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/">
              <span className="font-mono font-bold tracking-tighter text-2xl mb-4 block cursor-pointer">
                O.OLASHINA
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm font-sans mb-6">
              An engineer who designs and builds complete systems — from embedded hardware to user-facing digital platforms.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-mono font-bold text-foreground mb-4 uppercase text-sm">Navigation</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about"><span className="hover:text-primary transition-colors cursor-pointer">About</span></Link></li>
              <li><Link href="/projects"><span className="hover:text-primary transition-colors cursor-pointer">Projects</span></Link></li>
              <li><Link href="/blog"><span className="hover:text-primary transition-colors cursor-pointer">Blog</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Contact</span></Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono font-bold text-foreground mb-4 uppercase text-sm">Domains</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Embedded Systems</li>
              <li>PCB Design</li>
              <li>React & Next.js</li>
              <li>IoT Architecture</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-mono">
          <p>&copy; {currentYear} Olalekan Olashina. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Built with React & Vite</span>
            <span>Deployed on Replit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}