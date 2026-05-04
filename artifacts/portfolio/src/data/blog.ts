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
    slug: "embedded-to-web",
    title: "From Embedded Systems to the Web: Building Across Stacks",
    date: "2024-11-12",
    excerpt: "What years of embedded C taught me about writing better JavaScript — and vice versa.",
    imagePath: "/images/blog-embedded.png",
    content: `
The divide between hardware and software engineering is often treated as a rigid boundary. You're either deep in the silicon, managing registers and memory addresses, or you're high up in the browser, wrestling with the DOM and React state. But after years of traversing both domains, I've realized that the underlying principles are shockingly similar — and cross-pollinating them makes you a better engineer.

### Resource Constraints vs. Perceived Abundance

In embedded systems, constraints are physical and absolute. A microcontroller might have 32KB of SRAM. When you write C code for an Arduino or ESP8266, every byte matters. You don't dynamically allocate memory if you can help it; you avoid memory fragmentation like the plague. 

When you move to web development, the environment feels infinitely expansive. Modern browsers can consume gigabytes of RAM without breaking a sweat. It's easy to become complacent. You import a massive library for a single utility function, or you write React components that re-render unnecessarily because "the browser can handle it."

But applying embedded discipline to the web changes how you build. You start treating bundle size like microcontroller memory. You optimize your React renders with the same care you'd use when writing an interrupt service routine. The result? Web applications that are blisteringly fast and resource-efficient.

### State Management: From Registers to Redux

At its core, all programming is about managing state over time. In a hardware context, state might exist in hardware registers, flip-flops, or EEPROM. A state machine in embedded C must be deterministic — if a system enters an undefined state, it crashes or causes physical damage.

On the web, we use tools like Redux, Zustand, or React Context. A bug in web state management might just mean a button doesn't click, but the structural approach to solving the problem is identical. Learning how to design robust, deterministic state machines for hardware translates directly to building predictable, bug-free user interfaces.

### Asynchronous Operations

Hardware is inherently asynchronous. Sensors trigger interrupts, data arrives over UART or SPI, and timers fire independently of the main execution loop. You learn early on that blocking the main thread (with a \`delay()\` in Arduino, for example) is a sin because it prevents the system from responding to other events.

This is the exact same paradigm as JavaScript's Event Loop. The way Node.js or the browser handles asynchronous callbacks and promises is conceptually parallel to an interrupt-driven hardware architecture. Understanding the physical reality of asynchronous hardware makes mastering JavaScript Promises and \`async/await\` intuitive rather than magical.

### The Full System Perspective

Ultimately, the greatest advantage of working across both stacks is the ability to see the full picture. When I build a web dashboard for an IoT device, I'm not just sending HTTP requests to a black box. I know exactly how the packet is parsed, how the microcontroller processes it, and how the relay physically switches the load.

This end-to-end understanding removes the magic from technology. It allows for optimizations that single-domain engineers might miss, and it fosters a deep appreciation for the entire computing stack — from the electrons flowing through a PCB to the pixels rendering on a screen.
    `
  },
  {
    slug: "pcb-design-lessons",
    title: "5 PCB Design Lessons That Make Me a Better Frontend Engineer",
    date: "2025-01-20",
    excerpt: "Signal integrity, layout discipline, and design-for-manufacture — principles that apply everywhere.",
    imagePath: "/images/blog-pcb.png",
    content: `
Designing a Printed Circuit Board (PCB) feels like solving a complex, multi-dimensional puzzle where physics is actively trying to ruin your day. It requires immense discipline, foresight, and a healthy respect for constraints. 

Interestingly, many of the principles that govern good PCB design translate beautifully to frontend web development. Here are five lessons from routing copper that have made me a better React engineer.

### 1. Component Placement is 90% of the Work

In PCB design, if you place your components poorly, routing the traces becomes an absolute nightmare. Good designers spend the majority of their time just moving components around before drawing a single trace.

The same is true in React. If your component hierarchy and folder structure are poorly thought out, passing props and managing state becomes convoluted (often leading to prop drilling). Taking the time to properly architect the layout and modularity of your UI components saves hours of frustrating "routing" later on.

### 2. Signal Integrity Matters (Keep It Local)

High-speed signals on a PCB degrade over distance. You want your decoupling capacitors as close to the IC pins as possible.

In frontend development, "signal integrity" is about state proximity. Global state should be used sparingly. Whenever possible, keep your state as close to the components that need it. Localizing state reduces re-renders, simplifies debugging, and keeps the application architecture clean.

### 3. Design for Manufacture (DFM) = Developer Experience (DX)

A PCB that works in CAD but can't be manufactured or assembled efficiently is a bad design. DFM rules ensure that vias aren't too small, traces aren't too thin, and components have enough clearance for the pick-and-place machine.

In software, our "manufacturing" is the build process, and our assemblers are our fellow developers. Writing code with good DX — clear documentation, sensible linting rules, logical variable names, and modular architecture — is the software equivalent of DFM. It ensures the project can be maintained and scaled by a team.

### 4. Ground Planes and Global Contexts

Every PCB needs a solid ground plane to provide a clear return path for current and to reduce noise. It's a foundational layer that everything connects to.

In web apps, things like your Design System, Theme Provider, or Auth Context act as the ground plane. They provide the stable, consistent foundation that the rest of the application relies upon. If your "ground plane" is noisy or fragmented, the entire application suffers from inconsistent UI or unpredictable behavior.

### 5. DRC (Design Rule Check) is Your Linter

Before you generate Gerber files for production, you run a DRC. It checks for shorts, clearance violations, and unconnected nets. You never send a board to the fab without passing DRC.

TypeScript and ESLint are the DRC of the web world. They catch the silly mistakes — the unconnected nets and the shorts — before they ever make it to production. Respect the linter, configure it strictly, and never merge code with warnings.
    `
  },
  {
    slug: "wordpress-to-react",
    title: "Why I'm Moving My Clients from WordPress to React",
    date: "2025-03-08",
    excerpt: "Performance, maintainability, and the real cost of plugin dependency.",
    imagePath: "/images/blog-web.png",
    content: `
For years, WordPress has been the default answer for small to medium business websites. It's accessible, flexible, and the ecosystem is massive. I've built dozens of successful, high-converting sites using WordPress and Elementor. 

But recently, I've been actively migrating my client base toward modern React stacks (Next.js, Vite/React, Remix). Here is why the shift is not just a technical preference, but a business necessity.

### The Real Cost of Plugins

WordPress's greatest strength is its greatest weakness. Need a form? Install a plugin. Need SEO? Plugin. Need caching? Plugin. 

Eventually, a site accumulates 20-30 active plugins, all written by different developers with different standards. They fight for resources, load unnecessary CSS/JS on every page, and create a tangled web of dependencies. When WordPress core updates, the whole house of cards can collapse.

With a React ecosystem, we build exactly what we need. We use purposeful, scoped libraries (like React Hook Form or Zod) instead of bloated plugins. The dependencies are explicit, version-controlled via npm, and resolved at build time.

### Performance is Not a Plugin

Trying to make a heavy WordPress site fast is an exercise in frustration. You add caching layers, image optimizers, and script deferrers, but you are ultimately putting bandaids on an architecture that renders pages dynamically on the server for every request (or relies heavily on complex cache invalidation).

Modern React frameworks offer static site generation (SSG) or highly optimized server-side rendering (SSR) out of the box. A site built with Next.js or Astro doesn't need a caching plugin to be fast; speed is the default state.

### Security through Architecture

WordPress powers over 40% of the web, making it the biggest target for automated attacks. If a client forgets to update a single plugin, their site can be compromised. 

Headless architectures inherently reduce the attack surface. When you serve static HTML/JS from a CDN, there is no database exposed to the public internet, no login page (\`wp-admin\`) for bots to brute-force, and no PHP running on the edge server to exploit.

### The Developer Experience Translates to Client Value

When I build in React, I have TypeScript catching errors before they happen. I have component-driven architecture that allows me to build complex UIs quickly and reliably. I use Git for version control, meaning every change is tracked and reversible.

This superior Developer Experience (DX) translates directly into value for the client. Features are delivered faster, bugs are fewer, and the site is infinitely more scalable. The initial build might require more technical setup than installing a WordPress theme, but the total cost of ownership over 3-5 years is significantly lower.
    `
  }
];