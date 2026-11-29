'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useContactForm, insertContactSchema } from "@/hooks/use-contact";
import { Mail, Send, MessageCircle, Bug, ShieldCheck, Clock, Shield } from "lucide-react";
import Link from "next/link";

const ACCENT = "#00a884";
const LIGHT_BLUE_BG = "rgb(239, 246, 255)";
const LIGHT_BLUE_BORDER = "rgb(191, 219, 254)";

export default function Contact() {
  const { toast } = useToast();
  const contactMutation = useContactForm();

  const form = useForm<z.infer<typeof insertContactSchema>>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof insertContactSchema>) => {
    contactMutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message Sent!",
          description: "We've received your message and will get back to you soon.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-6 sm:py-12 px-0 sm:px-4 space-y-8 sm:space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-3 sm:space-y-4">
          <h1 className="text-[1.65rem] md:text-5xl font-display font-semibold">Contact Us</h1>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            We’re glad you’re here. If you have questions, suggestions, or need assistance with our invisible text tools, feel free to reach out.
          </p>
          <div className="text-xs sm:text-sm font-medium" style={{ color: ACCENT }}>
            Website: <Link href="https://invisiblecharacters.io" target="_blank" className="text-primary hover:text-primary/80 transition-colors">
              https://invisiblecharacters.io
            </Link>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="max-w-2xl mx-auto w-full">
          <Card className="glass-card w-full" style={{ border: `2px solid ${ACCENT}20`, borderTop: `4px solid ${ACCENT}` }}>
            <CardHeader className="p-4 sm:p-6 pb-3 sm:pb-6">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Send className="h-5 w-5" style={{ color: ACCENT }} />
                Send us a Message
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Fill out the form below and we&apos;ll get back to you within 24-48 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your Name"
                    {...form.register("name")}
                    className="bg-white/50"
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    {...form.register("email")}
                    className="bg-white/50"
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    {...form.register("message")}
                    className="min-h-[120px] bg-white/50"
                  />
                  {form.formState.errors.message && (
                    <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full text-white shadow-lg"
                  style={{ backgroundColor: ACCENT }}
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Contact Grid - Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* General Inquiries */}
          <div className="h-full">
            <Card className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-300 rounded-2xl p-4 sm:p-6 flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50 text-[#00a884] border border-emerald-100 flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">General Inquiries</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For general questions about our invisible character generator, compatibility issues, or technical concerns, contact us via email.
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <EmailBlock />
              </div>
            </Card>
          </div>

          {/* Suggestions & Feedback */}
          <div className="h-full">
            <Card className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-300 rounded-2xl p-4 sm:p-6 flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50 text-[#00a884] border border-emerald-100 flex-shrink-0">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Feedback</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Have an idea to improve InvisibleCharacters.io? Found a bug or noticed something not working correctly? We welcome your input to improve the platform.
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <EmailBlock label="Feedback:" />
              </div>
            </Card>
          </div>

          {/* Legal & Policy */}
          <div className="h-full">
            <Card className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-300 rounded-2xl p-4 sm:p-6 flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50 text-[#00a884] border border-emerald-100 flex-shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Legal &amp; Policy</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For copyright concerns, legal notices, or policy inquiries, please include your full name and a detailed description of your request.
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <EmailBlock />
              </div>
            </Card>
          </div>

          {/* Technical Support */}
          <div className="h-full">
            <Card className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-300 rounded-2xl p-4 sm:p-6 flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50 text-[#00a884] border border-emerald-100 flex-shrink-0">
                    <Bug className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Technical Support</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  If invisible text is not working, please mention the platform (Instagram, WhatsApp, etc.), device type, and a brief description of the issue.
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <EmailBlock label="Support:" />
              </div>
            </Card>
          </div>
        </div>

        {/* Info Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-slate-200">
          <div className="flex gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border bg-blue-50/70 border-blue-200/80 shadow-xs">
            <div className="p-2 sm:p-2.5 rounded-xl bg-white text-[#00a884] border border-blue-100 h-fit flex-shrink-0 shadow-xs">
              <Clock className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900 text-base">Response Time</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We typically respond within 24–48 business hours. Please note that response times may vary during weekends or holidays.
              </p>
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border bg-blue-50/70 border-blue-200/80 shadow-xs">
            <div className="p-2 sm:p-2.5 rounded-xl bg-white text-[#00a884] border border-blue-100 h-fit flex-shrink-0 shadow-xs">
              <Shield className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900 text-base">Privacy Notice</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your data is safe with us. Any information you share is handled strictly in accordance with our <Link href="/privacy-policy" className="underline font-semibold text-[#00a884]">Privacy Policy</Link> and used only for support communication.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Self-Help & Troubleshooting */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4 shadow-xs">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Quick Self-Help Before You Write</h2>
            <p className="text-sm text-slate-600">
              Looking for a specific blank character or formatting fix? Try these quick shortcuts:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href="/"
              className="p-3.5 rounded-xl border border-slate-200 hover:border-[#00a884] transition-colors bg-slate-50/70"
            >
              <div className="font-semibold text-slate-900">Blank Message Not Sending?</div>
              <div className="text-xs text-slate-600 mt-1">
                Switch between Hangul Filler (U+3164) and Braille Blank (U+2800) on our Invisible Text Generator.
              </div>
            </Link>
            <Link
              href="/free-fire-text"
              className="p-3.5 rounded-xl border border-slate-200 hover:border-[#00a884] transition-colors bg-slate-50/70"
            >
              <div className="font-semibold text-slate-900">Free Fire Name Rejected?</div>
              <div className="text-xs text-slate-600 mt-1">
                Use the Free Fire Name Spacer to copy verified U+3164 spacing compatible with FF MAX.
              </div>
            </Link>
            <Link
              href="/text-spacer"
              className="p-3.5 rounded-xl border border-slate-200 hover:border-[#00a884] transition-colors bg-slate-50/70"
            >
              <div className="font-semibold text-slate-900">Instagram Bio Line Breaks Collapsing?</div>
              <div className="text-xs text-slate-600 mt-1">
                Format multi-line captions cleanly with our dedicated Text Spacer tool.
              </div>
            </Link>
            <Link
              href="/text-tools"
              className="p-3.5 rounded-xl border border-slate-200 hover:border-[#00a884] transition-colors bg-slate-50/70"
            >
              <div className="font-semibold text-slate-900">Explore All Text Utilities</div>
              <div className="text-xs text-slate-600 mt-1">
                Browse Unicode Fonts, 100K Repeater, Upside Down, Reverse, and Mirror tools.
              </div>
            </Link>
          </div>
        </div>

        <div className="text-center pt-4">
          <p className="text-slate-500 font-medium text-sm">
            Thank you for using <Link href="/" className="text-[#00a884] font-semibold hover:underline">InvisibleCharacters.io</Link>. We look forward to assisting you.
          </p>
        </div>
      </div>
    </Layout>
  );
}

function EmailBlock({ label = "Email:" }: { label?: string }) {
  return (
    <div className="px-3.5 py-2 rounded-xl inline-flex items-center gap-2 border bg-blue-50/80 border-blue-200 text-xs sm:text-sm font-medium w-full sm:w-auto">
      <span className="font-semibold text-[#00a884]">{label}</span>
      <a 
        href="mailto:support@invisiblecharacters.io" 
        className="underline font-semibold text-[#00a884] transition-opacity hover:opacity-80 break-all"
      >
        support@invisiblecharacters.io
      </a>
    </div>
  );
}
