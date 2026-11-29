'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, EyeOff, Copy, Check, ChevronDown, FlipHorizontal, Sparkles, BookOpen, ArrowUpDown, Repeat, Sun, Moon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

import { copyToClipboard } from "@/lib/clipboard";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [copiedQuick, setCopiedQuick] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: "/", label: "Invisible Text" },
    { href: "/free-fire-text", label: "FF Invisible Text" },
    { href: "/reverse-text", label: "Reverse Text" },
    { href: "/text-spacer", label: "TextSpacer" },
  ];

  const utilityItems = [
    {
      href: "/upside-down-text",
      label: "Upside Down Text",
      desc: "Flip letters 180° vertically",
      icon: ArrowUpDown,
    },
    {
      href: "/text-repeater",
      label: "Text Repeater",
      desc: "Duplicate up to 100k times",
      icon: Repeat,
    },
    {
      href: "/mirror-text-generator",
      label: "Mirror Text",
      desc: "Flip & reflect text",
      icon: FlipHorizontal,
    },
    {
      href: "/unicode-text-converter",
      label: "Unicode Converter",
      desc: "Stylish Unicode fonts",
      icon: Sparkles,
    },
    {
      href: "/blog",
      label: "Blog",
      desc: "Guides & Unicode tips",
      icon: BookOpen,
    },
  ];

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname?.startsWith(path)) return true;
    return false;
  };

  const isUtilityActive = utilityItems.some((item) => isActive(item.href));

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleQuickCopy = async () => {
    const success = await copyToClipboard("\u3164");
    if (success) {
      setCopiedQuick(true);
      setTimeout(() => setCopiedQuick(false), 2000);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/70 shadow-xs">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2.5 group transition-all duration-300">
          <div className="p-2 bg-[#00a884] rounded-lg shadow-md shadow-[#00a884]/20 group-hover:shadow-[#00a884]/40 transition-shadow">
            <EyeOff className="h-5 w-5 text-white" />
          </div>
          <span className="font-semibold text-lg sm:text-xl tracking-tight text-slate-900">
            Invisible<span className="text-[#00a884]">Characters</span><span className="text-slate-500 font-medium">.io</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex gap-1 items-center">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
                  isActive(item.href)
                    ? "bg-[#00a884]/10 text-[#00a884] font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                )}
              >
                {item.label}
              </div>
            </Link>
          ))}

          {/* More Text Utilities Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
                isUtilityActive || dropdownOpen
                  ? "bg-[#00a884]/10 text-[#00a884] font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              )}
            >
              <span>More Text Utilities</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  dropdownOpen && "rotate-180"
                )}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-60 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-200/60 z-50"
              >
                {utilityItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors",
                        active
                          ? "bg-[#00a884]/10 text-[#00a884]"
                          : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <div
                        className={cn(
                          "p-2 rounded-lg shrink-0",
                          active
                            ? "bg-[#00a884] text-white"
                            : "bg-slate-100 text-slate-600"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold leading-tight">{item.label}</span>
                        <span className="text-xs text-slate-500 mt-0.5">{item.desc}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right side quick action */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickCopy}
            title="Instant copy single invisible character (U+3164)"
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer",
              copiedQuick
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-emerald-50 text-[#00a884] border-emerald-200 hover:bg-emerald-100"
            )}
          >
            {copiedQuick ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Quick Blank</span>
              </>
            )}
          </button>

          {/* Theme Toggle (Desktop & Mobile) */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-[#00a884] hover:text-[#00a884] dark:hover:border-[#00a884] dark:hover:text-[#00a884] transition-colors cursor-pointer"
          >
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 border-slate-200 dark:border-slate-700"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <div
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                    isActive(item.href)
                      ? "bg-[#00a884]/15 text-[#00a884] font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  {item.label}
                </div>
              </Link>
            ))}

            {/* Mobile More Text Utilities Accordion */}
            <div className="rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileDropdownOpen((prev) => !prev)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                  isUtilityActive
                    ? "bg-[#00a884]/15 text-[#00a884] font-semibold"
                    : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <span>More Text Utilities</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    mobileDropdownOpen && "rotate-180"
                  )}
                />
              </button>

              {mobileDropdownOpen && (
                <div className="pl-3 pr-1 py-1.5 space-y-1">
                  {utilityItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setIsOpen(false);
                          setMobileDropdownOpen(false);
                        }}
                      >
                        <div
                          className={cn(
                            "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                            isActive(item.href)
                              ? "bg-[#00a884]/15 text-[#00a884] font-semibold"
                              : "text-slate-600 hover:bg-slate-100"
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Quick copy invisible character:</span>
              <button
                onClick={handleQuickCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#00a884] text-white"
              >
                {copiedQuick ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedQuick ? "Copied!" : "Copy Blank"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
