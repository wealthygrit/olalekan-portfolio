import { useRoute, Link } from "wouter";
import { PageTransition } from "@/components/layout/PageTransition";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const project = projects.find((p) => p.slug === params?.slug);

  useSEO({
    title: project ? project.name : "Project Not Found",
    description: project ? project.description : ""
  });

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-primary hover:underline font-mono">
            Return to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="pt-24 pb-20 bg-background">
        {/* Hero Section */}
        <div className="border-b border-border bg-card">
          <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
            <Link href="/projects" className="inline-flex items-center text-sm font-mono text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              BACK TO PROJECTS
            </Link>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-mono px-3 py-1 bg-muted border border-border text-foreground uppercase">
                {project.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 leading-tight max-w-4xl">
              {project.name}
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        {/* Project Hero Image */}
        <div className="w-full border-b border-border overflow-hidden" style={{ maxHeight: "480px" }}>
          <img
            src={project.imagePath}
            alt={project.name}
            className="w-full h-full object-cover"
            style={{ maxHeight: "480px", width: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Project Content */}
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-16">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-primary"></div>
                  <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">01. The Problem</h2>
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                  {project.problem}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-primary"></div>
                  <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">02. The Approach</h2>
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                  {project.approach}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-primary"></div>
                  <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">03. The Solution</h2>
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                  {project.solution}
                </p>
              </section>

              <section className="p-8 bg-muted border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-primary"></div>
                  <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">04. The Outcome</h2>
                </div>
                <p className="text-lg font-medium text-foreground leading-relaxed">
                  {project.outcome}
                </p>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 p-6 border border-border bg-card">
                <h3 className="font-mono font-bold text-sm mb-4 border-b border-border pb-2">TECHNOLOGIES USED</h3>
                <ul className="space-y-3 mb-8">
                  {project.technologies.map(tech => (
                    <li key={tech} className="flex items-center text-sm">
                      <span className="w-1.5 h-1.5 bg-primary mr-3"></span>
                      {tech}
                    </li>
                  ))}
                </ul>
                
                {project.category === "web" && (
                  <a href="#" className="flex items-center justify-center w-full py-3 bg-primary text-primary-foreground font-mono text-sm font-bold hover:bg-primary/90 transition-colors">
                    LIVE SITE <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
                
                {project.category === "engineering" && (
                  <a href="#" className="flex items-center justify-center w-full py-3 border border-primary text-primary font-mono text-sm font-bold hover:bg-primary/10 transition-colors">
                    VIEW SCHEMATICS <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </PageTransition>
  );
}