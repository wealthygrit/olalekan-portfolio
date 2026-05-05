import { PageTransition } from "@/components/layout/PageTransition";
import { Link } from "wouter";
import { blogPosts } from "@/data/blog";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function Blog() {
  useSEO({
    title: "Writing",
    description: "Practical writing on frontend development, WordPress, UI engineering, and building digital products that perform."
  });

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">WRITING</h1>
            <p className="text-xl text-muted-foreground">
              Practical writing on frontend development, WordPress, UI engineering, and building digital products that perform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <div className="group cursor-pointer border border-border h-full flex flex-col bg-card hover:border-primary/50 transition-colors">
                  <div className="aspect-[16/9] border-b border-border overflow-hidden">
                    <img 
                      src={post.imagePath} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <time className="text-xs font-mono text-primary mb-3 block">{post.date}</time>
                    <h2 className="text-xl font-bold mb-4 leading-snug group-hover:text-primary transition-colors tracking-tight">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-8 flex-grow">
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
      </div>
    </PageTransition>
  );
}