"use client";

import Link from "next/link";
import {
  FileText,
  Download,
  Upload,
  Pencil,
  Zap,
  Shield,
  ArrowRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "ATS-Optimized",
    description:
      "Templates vetted by recruiters to pass applicant tracking systems — no formatting headaches.",
  },
  {
    icon: FileText,
    title: "Live Preview",
    description:
      "Watch your CV take shape in real time. Every edit instantly reflects on the preview.",
  },
  {
    icon: Pencil,
    title: "Edit Anytime",
    description:
      "Your CV is never final. Reopen, tweak, and update it whenever your experience changes.",
  },
  {
    icon: Download,
    title: "Export & Import",
    description:
      "Save your CV as a JSON file, re-import it on any device, and pick up right where you left off.",
  },
  {
    icon: Upload,
    title: "One-Click PDF",
    description:
      "Download a polished, print-ready PDF in seconds — ready to send to any employer.",
  },
  {
    icon: Shield,
    title: "Private & Free",
    description:
      "No sign-up, no servers, no tracking. Every byte stays in your browser.",
  },
];

const TEMPLATES = [
  { id: "classic", name: "Classic", accent: "border-gray-700" },
  { id: "modern", name: "Modern", accent: "border-blue-600" },
  { id: "minimalist", name: "Minimalist", accent: "border-gray-300" },
  { id: "executive", name: "Executive", accent: "border-gray-900" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileText size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">CV Builder</span>
          </div>
          <Link
            href="/builder"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
            <Zap size={14} />
            Free &bull; No Sign-up Required
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Build a Resume That
            <br />
            <span className="text-blue-600">Gets You Hired</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
            Build an ATS-friendly resume in minutes. Edit it anytime, export your
            data, and re-import it on any device — no account needed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/builder"
              className="group inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Start Building Your CV
              <ArrowRight
                size={18}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Template preview strip */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-wider mb-8">
            Choose from 4 professional templates
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TEMPLATES.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-full h-20 rounded-lg border-t-4 bg-gray-50 mb-3 ${t.accent}`}
                >
                  <div className="px-3 pt-3 space-y-1.5">
                    <div className="h-2 w-16 bg-gray-200 rounded mx-auto" />
                    <div className="h-1.5 w-20 bg-gray-100 rounded mx-auto" />
                    <div className="h-1.5 w-14 bg-gray-100 rounded mx-auto" />
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <f.icon size={22} className="text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to land your next role?
          </h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Create your CV, save it, and edit it anytime — all free, no account
            required.
          </p>
          <Link
            href="/builder"
            className="group inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-blue-50 transition-colors"
          >
            Start Building Now
            <ArrowRight
              size={18}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} CV Builder. All data stays in your
          browser.
        </div>
      </footer>
    </div>
  );
}
