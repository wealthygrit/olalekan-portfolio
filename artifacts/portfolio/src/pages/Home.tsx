import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Download, Cpu, Code2, Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { useSEO } from "@/hooks/useSEO";

export default function Home() {
  useSEO({
    title: "Systems Engineer & Full-Stack Developer",
    description: "Portfolio of Olalekan Olashina, a hybrid technical professional building from embedded hardware to user-facing digital platforms."
  });
  
  const featuredProjects = projects.slice(0, 3);
  
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-20 dark:opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-muted border border-border text-xs font-mono mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              SYSTEMS ENGINEER & FULL-STACK DEVELOPER
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6"
            >
              BRIDGING <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">HARDWARE</span> <br className="hidden md:block"/>
              AND <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">SOFTWARE</span>.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 font-sans leading-relaxed"
            >
              I design and build complete systems — from embedded hardware and PCB layouts to user-facing digital platforms. Engineering precision meets web scale.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/projects">
                <Button size="lg" className="rounded-none font-mono font-bold h-14 px-8 text-sm group">
                  VIEW PROJECTS
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-none font-mono font-bold h-14 px-8 text-sm">
                  HIRE ME
                </Button>
              </Link>
              <a href="/cv-olalekan-olashina.pdf" download>
                <Button size="lg" variant="ghost" className="rounded-none font-mono h-14 px-6 text-sm border-transparent hover:bg-muted">
                  <Download className="mr-2 w-4 h-4" />
                  CV
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className="py-24 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 border border-border bg-card hover:border-primary/50 transition-colors group"
            >
              <Cpu className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 tracking-tight">Embedded Systems</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Microcontroller programming, sensor integration, IoT architecture, and firmware development in C/C++.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 border border-border bg-card hover:border-primary/50 transition-colors group"
            >
              <Layers className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 tracking-tight">Hardware Design</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Circuit schematics, PCB layout using KiCad, thermal management, and power electronics design.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 border border-border bg-card hover:border-primary/50 transition-colors group"
            >
              <Code2 className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 tracking-tight">Web Engineering</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Modern frontend architecture with React, robust backend services, and high-performance digital platforms.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-sm font-mono text-primary mb-2 font-bold uppercase">Selected Work</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">ENGINEERING & DIGITAL</h3>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="rounded-none font-mono">
                ALL PROJECTS <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {featuredProjects.map((project, i) => (
              <motion.div 
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className={`lg:col-span-7 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <Link href={`/projects/${project.slug}`}>
                    <div className="aspect-[16/9] bg-muted border border-border overflow-hidden relative cursor-pointer">
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={`https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80`} 
                        alt={project.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
                      />
                    </div>
                  </Link>
                </div>
                <div className={`lg:col-span-5 ${i % 2 !== 0 ? 'lg:order-1' : ''} p-6 lg:p-10 bg-card border border-border lg:-ml-12 lg:z-20 relative`}>
                  <div className="flex gap-2 mb-4">
                    <span className="text-xs font-mono px-2 py-1 bg-muted border border-border text-muted-foreground uppercase">
                      {project.category}
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold mb-4 tracking-tight">
                    <Link href={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
                      {project.name}
                    </Link>
                  </h4>
                  <p className="text-muted-foreground mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="text-xs font-mono text-muted-foreground">
                        //{tech}
                      </span>
                    ))}
                  </div>
                  <Link href={`/projects/${project.slug}`}>
                    <Button variant="link" className="p-0 h-auto font-mono text-primary font-bold rounded-none hover:no-underline group/btn">
                      VIEW CASE STUDY 
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST WRITING */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-bold tracking-tighter">LATEST WRITING</h2>
            <Link href="/blog">
              <span className="text-sm font-mono hover:text-primary transition-colors cursor-pointer border-b border-transparent hover:border-primary">
                View all articles
              </span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <div className="group cursor-pointer border border-border h-full flex flex-col bg-background hover:border-primary/50 transition-colors">
                  <div className="aspect-[16/9] border-b border-border overflow-hidden">
                    <img 
                      src={post.imagePath} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <time className="text-xs font-mono text-primary mb-3 block">{post.date}</time>
                    <h3 className="text-lg font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto text-xs font-mono font-bold flex items-center">
                      READ ARTICLE <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}