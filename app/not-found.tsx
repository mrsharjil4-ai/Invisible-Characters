import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Home, Wrench, BookOpen, Mail, SearchX, ArrowRight, Flame } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto py-14 sm:py-20 px-4 text-center space-y-10">
      {/* Top Visual & Heading */}
      <div className="space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 text-[#00a884] text-xs font-medium tracking-wide">
          <SearchX className="h-3.5 w-3.5" />
          <span>404 — Page Not Found</span>
        </div>

        <h1 className="text-[1.65rem] sm:text-4xl font-display font-semibold tracking-tight text-slate-900">
          This Page Looks <span className="text-[#00a884]">Invisible</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto leading-relaxed">
          The page you are looking for doesn&apos;t exist, was moved, or had a typo in the URL. Jump back into our tools or guides below.
        </p>

        {/* Pill CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white bg-[#00a884] hover:bg-[#008f70] shadow-sm hover:shadow-md transition-all"
          >
            <Home className="h-4 w-4" />
            <span>Back to Generator</span>
          </Link>

          <Link
            href="/text-tools"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-[#00a884] hover:text-[#00a884] shadow-xs transition-all"
          >
            <Wrench className="h-4 w-4 text-[#00a884]" />
            <span>Browse All Tools</span>
          </Link>
        </div>
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-2">
        <Link href="/free-fire-text" className="group">
          <Card className="p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#00a884] hover:shadow-md hover:-translate-y-0.5 transition-all h-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#00a884] flex items-center justify-center">
                <Flame className="h-4 w-4" />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#00a884] group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-slate-900 group-hover:text-[#00a884] transition-colors">
                Free Fire Blank Name
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Copy U+3164 invisible nicknames for FF MAX.
              </p>
            </div>
          </Card>
        </Link>

        <Link href="/blog" className="group">
          <Card className="p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#00a884] hover:shadow-md hover:-translate-y-0.5 transition-all h-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#00a884] flex items-center justify-center">
                <BookOpen className="h-4 w-4" />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#00a884] group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-slate-900 group-hover:text-[#00a884] transition-colors">
                Unicode Guides
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Read tutorials on spaces and invisible text.
              </p>
            </div>
          </Card>
        </Link>

        <Link href="/contact" className="group">
          <Card className="p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#00a884] hover:shadow-md hover:-translate-y-0.5 transition-all h-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#00a884] flex items-center justify-center">
                <Mail className="h-4 w-4" />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#00a884] group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-slate-900 group-hover:text-[#00a884] transition-colors">
                Report a Link
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Let us know if something is missing.
              </p>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}
