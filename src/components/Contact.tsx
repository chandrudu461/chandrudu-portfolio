import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code } from "lucide-react";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "chandrudu461@gmail.com", href: "mailto:chandrudu461@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 93816 22291", href: "tel:+919381622291" },
  { icon: MapPin, label: "Location", value: "Hyderabad, India", href: undefined },
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/chandrudu-bugude-509773210" },
  { icon: Github, label: "GitHub", href: "https://github.com/chandrudu461" },
  { icon: Code, label: "LeetCode", href: "https://leetcode.com/u/chandrudu/" },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Section
      id="contact"
      label="Contact"
      title="Get in touch"
      intro="Open to discussing engineering roles, systems design, and interesting product problems. Email is the fastest way to reach me."
      tone="grey"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <ul className="divide-y divide-black/[0.08] rounded-[18px] bg-white px-6 py-2 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            {contactInfo.map((info) => (
              <li key={info.label} className="flex items-center gap-4 py-4">
                <info.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="break-all font-semibold text-foreground hover:text-primary">
                      {info.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-foreground">{info.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-muted-foreground shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-colors hover:text-primary"
              >
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="min-w-0 space-y-5 rounded-[18px] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
              Your Name
            </label>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              required
              className="h-11 rounded-xl border-transparent bg-[#f5f5f7] px-4 text-base md:h-11 md:text-base"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
              required
              className="h-11 rounded-xl border-transparent bg-[#f5f5f7] px-4 text-base md:h-11 md:text-base"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
              Message
            </label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Your message"
              required
              rows={6}
              className="resize-none rounded-xl border-transparent bg-[#f5f5f7] px-4 py-3 text-base md:text-base"
            />
          </div>
          <Button type="submit" size="lg" className="h-11 w-full rounded-full text-[15px] font-medium">
            <Send className="mr-2 h-4 w-4" aria-hidden="true" />
            Send Message
          </Button>
        </form>
      </div>
    </Section>
  );
}
