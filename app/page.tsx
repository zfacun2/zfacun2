"use client";
import React, { useState } from "react";
import { Lang, translations, productsList, reviewsRow1, reviewsRow2 } from "./data";
import { CfgCounterBanner, SupportChatWidget, PaymentModal } from "./Extras";

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; price: string } | null>(null);
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black">
      <div className="border-b border-white/10 bg-[#0a0a0a] py-2.5 px-4 text-center text-xs text-zinc-400">
        ⚡ {t.topBar}
      </div>

      <nav className="sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight">zfacun2</span>
            <span className="bg-white text-black text-[10px] font-black px-1.5 py-0.5 rounded uppercase">{t.badge}</span>
          </div>

          <div className="hidden md:flex gap-7 text-sm text-zinc-400">
            <a href="#inicio" className="hover:text-white transition">{t.navBio}</a>
            <a href="#catalogo" className="hover:text-white transition">{t.navCatalog}</a>
            <a href="#resenas" className="hover:text-white transition">{t.navReviews}</a>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-zinc-900 border border-white/15 rounded-lg p-0.5 text-xs font-bold">
              {(["es", "en", "pt"] as Lang[]).map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-md uppercase transition cursor-pointer ${
                    lang === code ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <a href="#catalogo" className="hidden sm:inline-block bg-white hover:bg-zinc-200 text-black font-bold text-xs sm:text-sm px-4 py-2 rounded-lg transition">
              {t.navBtn}
            </a>
          </div>
        </div>
      </nav>

      <section id="inicio" className="max-w-6xl mx-auto px-5 pt-10 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Columna Izquierda: Video Principal + Segundo Video con Flecha */}
          <div className="lg:col-span-7 space-y-6">
            {/* Video 1: Autoplay */}
            <div>
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                <iframe
                  className="w-full h-full"
                  src={"https://youtube.com" + "/embed/" + "M-Dud14Tozc?autoplay=1&mute=1&loop=1&playlist=M-Dud14Tozc"}
                  title="zfacun2 Gameplay Oficial"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mt-3 bg-[#0c0c0e] border border-white/10 rounded-xl px-4 py-3 text-xs">
                <a
                  href={"https://steamcommunity.com" + "/id/zfacun2"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-emerald-400 font-bold hover:underline"
                >
                  <span>{t.steamLabel}</span>
                  <span className="text-white">/id/zfacun2</span>
                </a>
                <div className="flex gap-4 text-zinc-400">
                  <a href={"https://tiktok.com" + "/@zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">TikTok</a>
                  <a href={"https://youtube.com" + "/@zFacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">YouTube</a>
                  <a href={"https://instagram.com" + "/zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
                </div>
              </div>
            </div>

            {/* Video 2: Comparativa en vivo con Flecha señalando */}
            <div className="bg-[#0c0c0e] border border-white/15 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs sm:text-sm font-black uppercase tracking-wide text-amber-400 flex items-center gap-2">
                  <span>Comparativa real: Sin CFG vs Con mi CFG</span>
                  <span className="text-lg animate-bounce">👇</span>
                </span>
                <span className="text-[11px] bg-white/10 text-zinc-300 px-2.5 py-0.5 rounded-full font-semibold">
                  Prueba 2026
                </span>
              </div>

              <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <iframe
                  className="w-full h-full"
                  src={"https://youtube.com" + "/embed/" + "1YZin4D9O2Y"}
                  title="¿Vale la pena usar una CFG en 2026? - zfacun2"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
                        <div className="bg-[#0c0c0e] border border-white/15 rounded-2xl p-4 sm:p-5">
              <div className="rounded-xl overflow-hidden border border-white/10 mb-4 bg-black">
                <img
                  src="/123.jpeg"
                  alt="Optimización Completa Counter-Strike 1.6 - zfacun2"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-black text-white">{t.optTitle}</h3>
                  <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full">
                    AnyDesk.com 100% Confiable • $100 USD / Pesos AR
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {t.optDesc}
                </p>

                <a
                  href={"https://instagram.com" + "/zfacun2"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-black text-xs sm:text-sm py-3 px-4 rounded-xl transition"
                >
                  {t.optBtn}
                </a>
              </div>
            </div>

          </div>

          {/* Columna Derecha: Quién es zfacun2 + Qué hace tu CFG + Estadísticas */}
          <div className="lg:col-span-5 bg-[#0c0c0e] border border-white/10 rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t.role}</span>
            <h1 className="text-3xl font-black mt-1 mb-3">{t.bioTitle}</h1>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              {t.bioParagraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] text-emerald-400 font-bold mb-2">
                <span>✓ Estadísticas Reales Verificadas (TikTok)</span>
                <span className="text-zinc-500">Top 99.5%</span>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-black">
                <img
                  src="/estadisticas-tiktok.jpg"
                  alt="Estadísticas reales de zfacun2 en TikTok"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
<CfgCounterBanner />
            <section id="catalogo" className="max-w-6xl mx-auto px-5 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-black">{t.catalogTitle}</h2>
          <p className="text-zinc-400 text-sm mt-1">{t.catalogSub}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productsList.map((prod) => {
            const isPrivate = prod.name === "CONFIG PRIVATE";
            const isAimbot = prod.name === "CFG AIMBOT";
            const isUnstoppable = prod.name === "CFG UNSTOPPABLE";
            const isTopTier = isPrivate || isAimbot || isUnstoppable;

            let cardStyle = "bg-[#0a0a0c] border-white/10 hover:border-white/35";
            let vipBadge = null;
            let btnStyle = "bg-white/10 hover:bg-white hover:text-black text-white";

            if (prod.highlight && !isUnstoppable) {
              cardStyle = "bg-[#111114] border-white/60 shadow-[0_0_25px_rgba(255,255,255,0.08)]";
              btnStyle = "bg-white hover:bg-zinc-200 text-black";
            }
            if (isPrivate) {
              cardStyle = "bg-gradient-to-b from-[#0b131a] to-[#0a0a0c] border-cyan-400/70 shadow-[0_0_25px_rgba(34,211,238,0.15)]";
              vipBadge = "🔥 MÁS COMPRADA";
              btnStyle = "bg-cyan-400 hover:bg-cyan-300 text-black";
            }
            if (isAimbot) {
              cardStyle = "bg-gradient-to-b from-[#1a100a] to-[#0a0a0c] border-orange-500/80 shadow-[0_0_30px_rgba(249,115,22,0.2)]";
              vipBadge = "⚡ MÁS POPULAR";
              btnStyle = "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black";
            }
            if (isUnstoppable) {
              cardStyle = "bg-gradient-to-b from-[#1c1608] to-[#09090b] border-amber-400 vip-card-glow";
              vipBadge = "👑 TOP VENTAS • EDICIÓN VIP";
              btnStyle = "bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:brightness-110 text-black shadow-lg shadow-amber-500/20";
            }

            return (
              <div
                key={prod.name}
                className={`relative rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group ${cardStyle}`}
              >
                {vipBadge && (
                  <div className="absolute -top-3 right-4 bg-black border border-white/20 text-white text-[10px] font-black px-3 py-1 rounded-full tracking-wider uppercase shadow-md animate-pulse">
                    {vipBadge}
                  </div>
                )}

                <div>
                  <span className="inline-block bg-white/10 text-zinc-200 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                    {prod.tag[lang]}
                  </span>
                  <h3 className="text-lg font-black mt-3 text-white group-hover:text-amber-300 transition-colors">
                    {prod.name}
                  </h3>
                  <div className="text-3xl font-black text-white my-3">
                    {prod.price} <span className="text-xs font-normal text-zinc-500">USD</span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">{prod.desc[lang]}</p>
                </div>
                                <a
                  href={"https://payhip.com" + "/zfacun2"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-black text-sm py-3 rounded-xl transition-all duration-200 group-hover:scale-[1.02] ${btnStyle}`}
                >
                  {t.buyBtn}
                </a>

                
              </div>
            );
          })}

        </div>
      </section>

      <footer className="border-t border-white/10 py-10 px-5 text-center text-xs text-zinc-500">
        <div className="flex flex-wrap justify-center gap-6 mb-4 text-sm text-zinc-400">
          <a href={"https://steamcommunity.com" + "/id/zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">Steam</a>
          <a href={"https://tiktok.com" + "/@zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">TikTok</a>
          <a href={"https://youtube.com" + "/@zFacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">YouTube</a>
          <a href={"https://instagram.com" + "/zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
          <a href={"https://facebook.com" + "/zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a>
          <a href={"https://payhip.com" + "/zfacun2"} target="_blank" rel="noopener noreferrer" className="hover:text-white">Payhip</a>
        </div>
        <p className="mb-1 text-zinc-400">Contacto / Sponsors: facupff@gmail.com</p>
        <p>© 2026 zfacun2 • Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
<SupportChatWidget />
