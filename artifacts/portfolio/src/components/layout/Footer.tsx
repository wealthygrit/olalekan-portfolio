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
              Frontend Developer, WordPress Expert, and UI Engineer — helping entrepreneurs and brands build digital products that perform.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.behance.net/wealth_techworld" target="_blank" rel="noreferrer" aria-label="Behance" className="text-muted-foreground hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.726-3h3.578c-.105-1.547-1.136-2.219-1.822-2.219-.761 0-1.603.517-1.756 2.219zM7.376 10.574c.06-1.132.557-1.906 1.509-2.085V8.43c-1.63-.183-2.85.562-2.85 2.197 0 .857.44 1.428 1.341 1.812zm-.909 3.082c-.198.327-.322.74-.322 1.282 0 1.682 1.087 2.507 3.05 2.507 1.77 0 2.95-.883 2.95-2.422 0-1.406-.923-2.118-2.4-2.47-.84-.203-1.56-.411-2.086-.88-.119-.103-.248-.226-.363-.375l-1.148-.388c.019.167.035.334.044.505l.275-.759zm3.748-.22c.648.168 1.065.476 1.065 1.015 0 .577-.408 1.014-1.26 1.014-.919 0-1.292-.462-1.292-1.015 0-.553.348-.922 1.033-1.014h.454zm-3.463-4.36C7.028 9.72 6.718 9.54 6.44 9.217a.87.87 0 01-.167-.507c0-.523.477-.933 1.264-.933.758 0 1.098.357 1.192.776l-.002.003c-.097.425-.455.643-.97.643a1.17 1.17 0 01-.462-.123zm-.548 4.436c0-.03.002-.06.004-.09l1.048.354c.06.18.138.339.23.474.336.49.869.748 1.57.748.82 0 1.476-.33 1.848-.895.341.437.516.99.516 1.66 0 2.09-1.52 3.131-3.669 3.131C5.23 18.9 4 17.62 4 15.696c0-.705.177-1.3.517-1.784zm6.817-7.637h-7v1.5h7v-1.5z"/>
                </svg>
              </a>
              <a href="mailto:wealthygrit@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-primary transition-colors">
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
            <h4 className="font-mono font-bold text-foreground mb-4 uppercase text-sm">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Frontend Engineering</li>
              <li>WordPress & WooCommerce</li>
              <li>UI Design Systems</li>
              <li>E-commerce Development</li>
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
