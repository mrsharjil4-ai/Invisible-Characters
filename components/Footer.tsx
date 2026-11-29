import Link from "next/link";
import { EyeOff } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/70 backdrop-blur-sm mt-auto">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="p-1.5 bg-[#00a884] rounded-md text-white">
                <EyeOff className="h-4 w-4" />
              </div>
              <span className="font-semibold text-lg tracking-tight text-slate-900">
                Invisible<span className="text-[#00a884]">Characters</span><span className="text-slate-500 font-medium">.io</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Create blank spaces, empty messages, invisible characters, and aesthetic fonts for social media profiles, gaming tags, and chats.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-sm tracking-wide uppercase">Text Utilities</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-[#00a884] transition-colors">
                  Invisible Text Generator
                </Link>
              </li>
              <li>
                <Link href="/free-fire-text" className="hover:text-[#00a884] transition-colors">
                  Free Fire Invisible Name
                </Link>
              </li>
              <li>
                <Link href="/unicode-text-converter" className="hover:text-[#00a884] transition-colors">
                  Unicode Font Converter
                </Link>
              </li>
              <li>
                <Link href="/reverse-text" className="hover:text-[#00a884] transition-colors">
                  Reverse Text Generator
                </Link>
              </li>
              <li>
                <Link href="/mirror-text-generator" className="hover:text-[#00a884] transition-colors">
                  Mirror Text Generator
                </Link>
              </li>
              <li>
                <Link href="/text-spacer" className="hover:text-[#00a884] transition-colors">
                  Aesthetic Text Spacer
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-sm tracking-wide uppercase">Legal & Info</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-[#00a884] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#00a884] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#00a884] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#00a884] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-sm tracking-wide uppercase">Help Links</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/text-tools" className="hover:text-[#00a884] transition-colors">
                  Text Tools
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#00a884] transition-colors">
                  Articles &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#00a884] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} InvisibleCharacters.io. All rights reserved. Free online Unicode text utilities.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:underline">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
