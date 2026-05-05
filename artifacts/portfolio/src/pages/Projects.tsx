import { useState } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function Projects() {
  useSEO({
    title: "Projects",
    description: "Client work and digital products — WordPress sites, frontend applications, UI systems, and more."
  });

  const [filter, setFilter] = useState<"all" | "engineering" | "web">("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-16">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">PROJECTS</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Client work and digital products — WordPress sites, frontend applications, UI systems, and more.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-4">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 font-mono text-sm transition-colors ${
                filter === "all" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ALL WORK
            </button>
            <button
              onClick={() => setFilter("web")}
              className={`px-4 py-2 font-mono text-sm transition-colors ${
                filter === "web" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              WEB & DIGITAL
            </button>
            <button
              onClick={() => setFilter("engineering")}
              className={`px-4 py-2 font-mono text-sm transition-colors ${
                filter === "engineering" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ENGINEERING
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.slug}
                >
                  <Link href={`/projects/${project.slug}`}>
                    <div className="group cursor-pointer bg-card border border-border h-full flex flex-col hover:border-primary/50 transition-colors">
                      <div className="aspect-[16/9] border-b border-border relative overflow-hidden bg-muted">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10"></div>
                        {/* Placeholder image, using Unsplash strictly as fallback if generate_image isn't run, but instructed to use abstract tech */}
                        <img 
                          src={`https://images.unsplash.com/photo-${project.category === 'engineering' ? '1518770660439-4636190af475' : '1555066931-4365d14bab8c'}?auto=format&fit=crop&w=800&q=80`} 
                          alt={project.name}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6 md:p-8 flex flex-col flex-grow">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono px-2 py-1 bg-muted border border-border text-muted-foreground uppercase">
                            {project.category}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-6 flex-grow">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.slice(0, 3).map(tech => (
                            <span key={tech} className="text-xs font-mono text-muted-foreground">
                              //{tech}
                            </span>
                          ))}
                        </div>
                        <div className="mt-auto text-xs font-mono font-bold flex items-center text-foreground group-hover:text-primary transition-colors">
                          VIEW DETAILS <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}