import { useState } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Send } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  useSEO({
    title: "Contact",
    description: "Get in touch for freelance opportunities, consulting, and full-time roles."
  });

  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const res = await fetch("https://formspree.io/f/xqenbqkj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(
          json.errors?.map((e: { message: string }) => e.message).join(", ") ||
            "Submission failed"
        );
      }
      toast({
        title: "Message received.",
        description: "Thanks for reaching out. I'll get back to you shortly.",
      });
      form.reset();
    } catch (err) {
      toast({
        title: "Couldn't send your message.",
        description:
          err instanceof Error
            ? err.message
            : "Please try again or email directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Column */}
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">INITIATE <br/> CONTACT.</h1>
              <p className="text-xl text-muted-foreground mb-12 max-w-md">
                Available for freelance opportunities, consulting, and full-time roles in hardware or web engineering.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-muted border border-border flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-bold text-foreground mb-1">EMAIL</h3>
                    <a href="mailto:wealthygrit@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                      wealthygrit@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-muted border border-border flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-bold text-foreground mb-1">LOCATION</h3>
                    <p className="text-muted-foreground">
                      Available Worldwide (Remote)<br/>
                      Based in Lagos, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-card border border-border p-6 md:p-10 relative">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -translate-x-1 -translate-y-1"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary translate-x-1 -translate-y-1"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary -translate-x-1 translate-y-1"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary translate-x-1 translate-y-1"></div>

              <h2 className="text-2xl font-bold mb-8 tracking-tight">Send a Message</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-xs uppercase">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="rounded-none border-border bg-background h-12 focus-visible:ring-1 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-xs uppercase">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" className="rounded-none border-border bg-background h-12 focus-visible:ring-1 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase">Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="Project Inquiry" className="rounded-none border-border bg-background h-12 focus-visible:ring-1 focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project..." 
                            className="rounded-none border-border bg-background min-h-[150px] resize-none focus-visible:ring-1 focus-visible:ring-primary" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full rounded-none h-14 font-mono font-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "TRANSMITTING..." : (
                      <>SEND MESSAGE <Send className="w-4 h-4 ml-2" /></>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
            
          </div>
        </div>
      </div>
    </PageTransition>
  );
}