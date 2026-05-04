import { useRoute, Link } from "wouter";
import { PageTransition } from "@/components/layout/PageTransition";
import { blogPosts } from "@/data/blog";
import { ArrowLeft } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const post = blogPosts.find((p) => p.slug === params?.slug);

  useSEO({
    title: post ? post.title : "Post Not Found",
    description: post ? post.excerpt : ""
  });

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-primary hover:underline font-mono">
            Return to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="pt-24 pb-24 bg-background">
        <article className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-sm font-mono text-muted-foreground hover:text-primary transition-colors mb-12">
              <ArrowLeft className="w-4 h-4 mr-2" />
              BACK TO WRITING
            </Link>

            <header className="mb-12">
              <time className="text-sm font-mono text-primary mb-4 block">
                {post.date}
              </time>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight">
                {post.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            </header>

            <div className="aspect-[21/9] border border-border mb-16 overflow-hidden bg-card">
              <img 
                src={post.imagePath} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
            </div>

            <div 
              className="prose prose-neutral dark:prose-invert prose-lg max-w-none 
              prose-headings:font-bold prose-headings:tracking-tight 
              prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6 prose-h3:border-b prose-h3:border-border prose-h3:pb-2
              prose-p:leading-relaxed prose-p:text-muted-foreground
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>').replace(/### (.*?)<br\/>/g, '<h3>$1</h3>') }}
            />
            
            <div className="mt-20 pt-10 border-t border-border flex items-center justify-between">
              <div className="font-mono text-sm font-bold">SHARE ARTICLE</div>
              <div className="flex gap-4">
                <button className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">TWITTER</button>
                <button className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">LINKEDIN</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}