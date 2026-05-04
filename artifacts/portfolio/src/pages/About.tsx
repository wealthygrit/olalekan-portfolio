import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function About() {
  useSEO({
    title: "About",
    description: "Learn more about my background in Electronic & Electrical Engineering and Computer Science."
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
                  THE MAN <br /> BEHIND <br /> THE SYSTEM.
                </h1>
                <p className="text-muted-foreground font-mono text-sm mb-8 leading-relaxed">
                  // B.Sc. Electronic & Electrical Engineering (In View)<br />
                  // B.Sc. Computer Science (In Progress)<br />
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
                "I am a hybrid technical professional. I don't just write code; I understand the physical systems that run it. I don't just build circuits; I build the digital platforms that control them."
              </div>

              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">The Background</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    My journey didn't start with a high-level framework; it started close to the metal. I wanted to understand exactly how computers worked, which led me to pursue a National Diploma in Computer Engineering, where I graduated with Distinction as the top student in my cohort. 
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    That foundation in physical computing and low-level logic became the bedrock of my career. Currently pursuing dual degrees in Electronic & Electrical Engineering and Computer Science, I operate comfortably at any layer of the technology stack.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">The Duality</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div className="bg-muted/30 p-6 border border-border">
                      <h3 className="font-mono text-primary font-bold text-sm mb-4">01. HARDWARE & SYSTEMS</h3>
                      <ul className="space-y-2 text-sm text-foreground">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Embedded C/C++ (Arduino, ESP8266/ESP32)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          PCB Layout & Circuit Design (KiCad)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Analog & Digital Electronics
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          IoT Systems Architecture
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Hardware Testing & Debugging
                        </li>
                      </ul>
                    </div>

                    <div className="bg-muted/30 p-6 border border-border">
                      <h3 className="font-mono text-primary font-bold text-sm mb-4">02. WEB & SOFTWARE</h3>
                      <ul className="space-y-2 text-sm text-foreground">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Modern JavaScript / TypeScript
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          React, Next.js, and Modern Frameworks
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Advanced WordPress & Headless CMS
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Tailwind CSS & UI/UX Implementation
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary"></span>
                          Performance Optimization
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold tracking-tight border-b border-border pb-4 mb-6">Why It Matters</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    In an industry where specialization often creates silos, being a generalist across the entire vertical stack is a superpower. When I build a web dashboard for an IoT device, I'm not making assumptions about the data payload—I designed the firmware sending it. When I design a PCB, I'm thinking about how the resulting data will be visualized on the frontend.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    This holistic perspective allows me to architect systems that are robust, efficient, and highly performant from the silicon to the screen.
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