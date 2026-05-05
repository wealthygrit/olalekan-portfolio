export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imagePath: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "wordpress-best-cms-2025",
    title: "Why WordPress is Still the Best Platform for Client Websites in 2025",
    date: "2025-03-08",
    excerpt: "Despite the noise around headless and React, WordPress remains unbeatable for most client projects — here's why.",
    imagePath: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    content: `
Every few months, a new JavaScript framework drops and the dev community declares WordPress dead. I've heard it since 2018. And yet here we are in 2025, WordPress still powers over 43% of the web — and for client work, it remains my first recommendation in the majority of cases.

Let me explain why, without the tribal loyalty you usually see in these debates.

### Clients Need to Own Their Content

The most underrated feature of WordPress isn't Gutenberg, Elementor, or its plugin ecosystem. It's this: a client can log in on day one and update their own site.

For a small business owner, a coach, or a startup founder, that independence is invaluable. They don't need to file a support ticket every time they want to change a price or swap a team photo. WordPress gives them that control without requiring technical knowledge.

When I hand over a WordPress site, I'm handing over a tool my client can actually use. That's a product decision as much as a technical one.

### The Plugin Ecosystem is a Feature, Not a Bug

Developers love to criticize WordPress plugins. And yes — poorly chosen plugins create bloat, security vulnerabilities, and maintenance nightmares. But that's a developer discipline problem, not a platform problem.

When I build a WordPress site, I'm deliberate: I choose minimal, well-maintained plugins, I audit their update history, and I avoid stacking multiple tools that do the same thing. With that discipline, the plugin ecosystem is extraordinary. Need an LMS, a booking system, a membership layer, or a WooCommerce store? The ecosystem has battle-tested solutions that would take months to build from scratch.

### WooCommerce is Still the Most Flexible E-commerce Platform

I've worked with Shopify, WooCommerce, and custom React storefronts. For most clients — especially those who need custom pricing rules, wholesale tiers, or complex product configurations — WooCommerce wins on flexibility every time.

Shopify is great for simple stores that want to move fast. But the moment a client has specific requirements, you hit Shopify's walls. WooCommerce is open, extensible, and fully owned by the client.

### When React and Next.js Are the Right Call

I'm not anti-React. I build production React applications, and I recommend Next.js for the right use cases: marketing sites where performance is mission-critical, web apps with complex interactivity, or projects where the team has the technical capacity to manage a JavaScript codebase long-term.

The key word is "right use cases." A local law firm, a fitness coach, or a restaurant group doesn't need a Next.js app. They need a fast, reliable, easy-to-manage website — and WordPress, built well, delivers exactly that.

### The Bottom Line

The best platform is the one that solves the client's actual problem. For most small and medium business websites, WordPress does that better than anything else available. I'll keep using it as my primary tool for client work — and I'll keep ignoring the Twitter developers who tell me it's dead.
    `
  },
  {
    slug: "high-converting-landing-pages",
    title: "How I Design Landing Pages That Actually Convert",
    date: "2025-01-20",
    excerpt: "Conversion isn't magic — it's structure. Here's the framework I use for every client landing page.",
    imagePath: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    content: `
I've built landing pages for financial advisors, HR consultancies, e-commerce brands, legal firms, and educational platforms. Some of them converted exceptionally well. Some didn't. Over time, I've developed a repeatable framework for thinking about conversion — and it has nothing to do with colour psychology or button shapes.

It starts with understanding that a landing page is a conversation, not a brochure.

### Start With the Problem, Not the Product

The most common mistake I see in client briefs: they want to lead with who they are. "Welcome to Dominion HR — a premier human resources consultancy serving mid-size businesses."

Nobody cares. Not immediately.

What visitors care about is whether you understand their problem. The hero section of every page I build leads with the pain point or desired outcome the target customer already has in their head. If you can articulate their problem better than they can, they assume you have the solution.

### The Hierarchy of Trust

A landing page has to earn trust progressively. I think of it as a staircase:

**Step 1 — Relevance.** The headline tells the visitor they're in the right place within three seconds. If they have to scroll to figure out what you do, you've already lost them.

**Step 2 — Credibility.** Social proof comes early: client logos, testimonials, numbers. Not buried at the bottom — near the top, before the first CTA. Trust must precede the ask.

**Step 3 — Clarity.** What exactly do you get? What does the process look like? How much does it cost? The more ambiguity, the more friction. I push clients to be specific even when they're uncomfortable with it.

**Step 4 — The Ask.** Only after relevance, credibility, and clarity does the CTA fully land. By this point, the visitor is either qualified or not. A good CTA just makes the next step obvious.

### Mobile-First Isn't a Responsive Checkbox

When I say mobile-first, I mean I design for mobile before desktop — not just "make sure it looks OK on small screens." More than 60% of web traffic is mobile, and most of that is social referral. The first impression for most visitors is a 390px-wide screen.

That changes decisions: font sizes, button tap targets, form field spacing, and how aggressively you crop content. A desktop-first page forced into mobile always feels compressed. A mobile-first page expanded to desktop feels natural.

### Speed is a Conversion Metric

A one-second delay in page load reduces conversions by 7%, according to a widely cited Akamai study. I treat page speed as a primary design requirement, not an afterthought.

On WordPress builds, that means: choosing a lean theme, compressing and lazy-loading images, removing unused scripts, and leveraging caching. I run every page through PageSpeed Insights before handoff. A landing page that scores under 80 on mobile isn't done yet.

### The Framework in One Sentence

Every landing page I build answers four questions in order: Why should you care? Why should you trust us? What exactly do you get? What do you do next?

Get that sequence right, and conversion follows naturally.
    `
  },
  {
    slug: "engineering-mindset-frontend",
    title: "The Engineering Habit That Makes Me a Better Frontend Developer",
    date: "2024-11-12",
    excerpt: "A background in electrical engineering taught me one discipline that most web developers skip — and it shows in the quality of the work.",
    imagePath: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    content: `
I came into web development through an unusual path. Before I wrote my first line of JavaScript, I was designing circuits, reading datasheets, and debugging hardware with an oscilloscope. My training was in electronic and electrical engineering — a discipline where mistakes are expensive, specifications are rigid, and "it works on my machine" is not a valid excuse.

That background shaped how I approach frontend development in one specific way: I think in systems before I think in components.

### What "Thinking in Systems" Actually Means

In electronics, before you pick a single component, you define the system requirements. What's the input voltage range? What's the maximum current draw? What happens at temperature extremes? You model the whole before you build the parts.

Most web developers start with the component. They open a new React file, start building the button, then the form, then realize the state management doesn't scale, then refactor. It's an iterative process that works — but it creates hidden complexity that compounds over time.

When I take on a new frontend project, I spend time up front mapping the data flows, the state boundaries, and the interaction patterns before I write a component. It slows the first day. It speeds up every day after.

### Specs Before Code

In hardware engineering, you work from a specification. The spec defines exactly what the system must do, and your job is to realize that spec in silicon and copper.

I carry this habit into web work. Before I build anything meaningful for a client, I write a brief specification: what pages exist, what each section must communicate, what the form must validate, what happens on error states. It's not a 50-page document — it's a structured set of decisions made before I open VS Code.

This habit catches problems early. A client who reviews a written spec will often say "actually, we need a pricing table on that page" — much cheaper to add in a document than to retrofit into a built layout.

### Tolerance Stacking: Why Small Details Compound

In precision mechanical engineering, there's a concept called tolerance stacking. Individual components each have small dimensional tolerances. When you assemble a complex mechanism, those tolerances stack up — and can produce a final assembly that's outside specification even though every individual part passed QC.

Web projects have the same phenomenon. A slightly ambiguous brand guideline, a vague brief, a component built without accessibility in mind, a colour that's "close enough" to the brand palette — individually, these are small. Assembled together, they produce a site that feels off even when no single element is obviously wrong.

I think about tolerance stacking in my design reviews. I look for the small decisions that seem inconsequential but will compound into a perception problem at the end.

### The Practical Takeaway

You don't need an engineering degree to think like an engineer. The habits that carry over are simple:

Define requirements before you build. Consider edge cases and failure modes early. Test at the boundaries, not just the happy path. Document decisions so future you (or a teammate) understands why, not just what.

These habits don't slow you down. They move the rework — from the end of the project, where it's expensive, to the beginning, where it's cheap.

That's the engineering mindset applied to frontend development. It's not glamorous. But it's the difference between a site that works and a site that lasts.
    `
  }
];
