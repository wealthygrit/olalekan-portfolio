import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function About() {
  useSEO({
    title: "About",
    description: "Frontend Developer, WordPress Expert, and UI Engineer helping entrepreneurs and brands build high-performance digital products."
  });

  return (
    <PageTransition>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Left Column - Sticky */}
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight">
                  THE DEVELOPER<br />BEHIND<br />THE WORK.
                </h1>
                <p className="text-muted-foreground font-mono text-sm mb-8 leading-relaxed">
                  // Frontend Developer<br />
                  // WordPress Expert<br />
                  // UI Engineer<br />
                  // ND Computer Engineering (Distinction)
                </p>
                <a href="/cv-olalekan-olashina.pdf" download>
                  <Button className="rounded-none font-mono font-bold w-full md:w-auto h-12">
                    <Download className="mr-2 w-4 h-4" /> DOWNLOAD CV
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="lg:col-span-8 prose prose-neutral dark:prose-invert prose-lg max-w-none">
              <div className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-12 border-l-4 border-primary pl-6">
                "I help entrepreneurs and brands bring their vision to life online — building websites that are fast, beautiful, and built to convert."
              </div>

              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">The Background</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    I started my journey close to the foundations of computing — graduating with Distinction as the top student in my National Diploma cohort. That rigorous technical grounding gave me something most web developers don't have: a deep understanding of how systems actually work beneath the surface.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Today, I channel that engineering discipline into building digital products. I work with entrepreneurs, agencies, and growth-stage businesses to create WordPress sites, frontend applications, and UI systems that look premium and perform exceptionally — currently deepening that foundation through dual degrees in Electronic & Electrical Engineering and Computer Science.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">What I Do</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div className="bg-muted/30 p-6 border border-border">
                      <h3 className="font-mono text-primary font-bold text-sm mb-4">01. FRONTEND & WEB</h3>
                      <ul className="space-y-2 text-sm text-foreground">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          WordPress, Elementor & WooCommerce
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          React, Next.js & Modern Frameworks
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Tailwind CSS & Responsive UI
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          E-commerce & Shopify Development
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Performance Optimization & SEO
                        </li>
                      </ul>
                    </div>

                    <div className="bg-muted/30 p-6 border border-border">
                      <h3 className="font-mono text-primary font-bold text-sm mb-4">02. UI & DESIGN SYSTEMS</h3>
                      <ul className="space-y-2 text-sm text-foreground">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          UI/UX Design & Prototyping
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Component Library Architecture
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Brand Identity & Creative Design
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Mobile-First & Accessible Design
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          API Integrations & CMS Systems
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">The Engineering Edge</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    My background in electronic and electrical engineering gives me a rare advantage in web work. I think in systems. I care about how things are wired together, not just how they look. When I build a website, I'm thinking about load performance like a circuit engineer thinks about signal integrity — every millisecond matters, every dependency has a cost.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    That discipline translates directly into cleaner code, better architecture decisions, and digital products that don't just look good on launch day — they hold up over time.
                  </p>
                </section>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}
