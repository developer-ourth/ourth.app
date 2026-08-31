"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { 
  Globe, 
  Smartphone, 
  TreePine, 
  Copy, 
  Check, 
  ExternalLink, 
  QrCode, 
  X, 
  Sparkles,
  Share2
} from "lucide-react";

interface GatewayLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  badge: string;
  icon: typeof Globe;
  gradient: string;
  accentColor: string;
  qrColor: string;
}

const GATEWAY_LINKS: GatewayLink[] = [
  {
    id: "website",
    title: "Official Website & Shop",
    subtitle: "Explore our eco-friendly tableware marketplace & place orders directly online",
    url: "https://healingourth.com",
    badge: "MAIN MARKETPLACE",
    icon: Globe,
    gradient: "from-[#25784C] to-[#1A5C2E]",
    accentColor: "#76A52E",
    qrColor: "#0D3A27",
  },
  {
    id: "app",
    title: "OURTH Mobile App",
    subtitle: "Shop on the go, earn 🌱 Green Points, track orders & access instant rewards",
    url: "https://healingourth.com/app",
    badge: "ANDROID & IOS APP",
    icon: Smartphone,
    gradient: "from-[#1A5C2E] to-[#0D3A27]",
    accentColor: "#A3D95B",
    qrColor: "#1A5C2E",
  },
  {
    id: "linktree",
    title: "Linktree & Social Hub",
    subtitle: "Connect with us on Instagram, LinkedIn, YouTube, and official announcements",
    url: "https://linktr.ee/healingourth",
    badge: "SOCIAL & COMMUNITY",
    icon: TreePine,
    gradient: "from-[#386641] to-[#25784C]",
    accentColor: "#6B9080",
    qrColor: "#0D3A27",
  },
];

export default function Home() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeModalLink, setActiveModalLink] = useState<GatewayLink | null>(null);

  const handleCopy = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleShare = async (title: string, url: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Healing OURTH — ${title}`,
          url: url,
        });
      } catch (e) {
        console.log("Share dismissed", e);
      }
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <main className="relative flex-1 flex flex-col items-center justify-between p-4 sm:p-6 md:p-10 max-w-6xl mx-auto w-full overflow-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#76A52E]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-[#25784C]/25 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-[#1A5C2E]/30 rounded-full blur-[130px] pointer-events-none" />

      {/* 1. Header Section */}
      <header className="flex flex-col items-center text-center mt-4 mb-8 sm:mb-12 relative z-10">
        {/* Gateway Domain Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-semibold text-[#A3D95B] mb-6 shadow-lg">
          <Sparkles className="w-4 h-4 text-[#76A52E] animate-spin-slow" />
          <span>ourth.app — Official Gateway</span>
        </div>

        {/* Brand Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
          Healing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#76A52E] via-[#A3D95B] to-[#94C947]">OURTH</span>
        </h1>

        <p className="text-sm sm:text-lg text-emerald-100/80 max-w-2xl font-medium leading-relaxed px-4">
          Sustainable Tableware for a Plastic-Free Future. Scan any QR code below or tap a button to connect instantly.
        </p>
      </header>

      {/* 2. Interactive QR Gateway Cards Grid */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10 mb-12">
        {GATEWAY_LINKS.map((link) => {
          const Icon = link.icon;
          const isCopied = copiedId === link.id;

          return (
            <div
              key={link.id}
              className="group relative flex flex-col items-center justify-between rounded-3xl p-6 sm:p-7 bg-[#09261A]/80 border border-white/10 hover:border-[#76A52E]/50 transition-all duration-300 hover:-translate-y-1.5 shadow-2xl backdrop-blur-xl"
            >
              {/* Top Card Badge */}
              <div className="w-full flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-emerald-300">
                  {link.badge}
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#25784C]/30 flex items-center justify-center text-[#76A52E] group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* QR Code Container (Interactive & Tap-to-Enlarge) */}
              <div
                onClick={() => setActiveModalLink(link)}
                className="relative cursor-pointer group/qr my-4 p-4 rounded-2xl bg-white shadow-xl flex items-center justify-center border-4 border-[#FAF8F3] hover:shadow-[#76A52E]/30 transition-all"
                title="Tap to enlarge QR Code"
              >
                <QRCodeSVG
                  value={link.url}
                  size={160}
                  level="H"
                  includeMargin={false}
                  fgColor={link.qrColor}
                  bgColor="#FFFFFF"
                />
                
                {/* QR Hover Overlay Hint */}
                <div className="absolute inset-0 bg-[#0D3A27]/85 opacity-0 group-hover/qr:opacity-100 transition-opacity rounded-xl flex flex-col items-center justify-center text-white p-2 text-center backdrop-blur-xs">
                  <QrCode className="w-7 h-7 mb-1 text-[#76A52E]" />
                  <span className="text-xs font-bold">Tap to Enlarge</span>
                </div>
              </div>

              {/* Card Text Content */}
              <div className="text-center mt-2 mb-6 flex-1 flex flex-col justify-center">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#A3D95B] transition-colors">
                  {link.title}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed">
                  {link.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex flex-col gap-2.5">
                {/* Main CTA Button */}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 px-4 rounded-xl bg-gradient-to-r ${link.gradient} text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:opacity-95 transition-all shadow-md active:scale-[0.98]`}
                >
                  <span>Open {link.id === "website" ? "Website" : link.id === "app" ? "App" : "Linktree"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                {/* Secondary Copy & Share Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(link.id, link.url)}
                    className="flex-1 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#76A52E]" />
                        <span className="text-[#76A52E]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleShare(link.title, link.url)}
                    className="py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-emerald-200 flex items-center justify-center transition-colors"
                    title="Share link"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Footer Section */}
      <footer className="w-full pt-6 border-t border-white/10 text-center relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/60 font-medium">
        <div>
          © {new Date().getFullYear()} <strong className="text-white">Healing OURTH</strong>. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <a href="https://healingourth.com" className="hover:text-white transition-colors">healingourth.com</a>
          <span>•</span>
          <span className="text-[#76A52E] font-semibold">ourth.app</span>
        </div>
      </footer>

      {/* 4. Enlarge QR Code Modal */}
      {activeModalLink && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveModalLink(null)}
        >
          <div
            className="relative w-full max-w-sm bg-[#09261A] border border-white/20 rounded-3xl p-6 flex flex-col items-center text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalLink(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] uppercase tracking-widest font-bold px-3 py-1 rounded-md bg-[#76A52E]/20 text-[#A3D95B] mb-4">
              {activeModalLink.badge}
            </span>

            <h3 className="text-2xl font-bold text-white mb-1">
              {activeModalLink.title}
            </h3>
            <p className="text-xs text-emerald-200/70 mb-6">
              Scan with your phone camera to open
            </p>

            {/* High Res Enlarged QR */}
            <div className="p-6 rounded-2xl bg-white shadow-2xl border-4 border-[#FAF8F3] mb-6">
              <QRCodeSVG
                value={activeModalLink.url}
                size={220}
                level="H"
                includeMargin={false}
                fgColor={activeModalLink.qrColor}
                bgColor="#FFFFFF"
              />
            </div>

            <a
              href={activeModalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#25784C] hover:bg-[#1A5C2E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <span>Visit Link Directly</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </main>
  );
}
