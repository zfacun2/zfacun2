"use client";
import React, { useState, useEffect } from "react";

const DATOS_CONTACTO = {
  titular: "Facundo Ballesteros",
  aliasBancoProvincia: "bitjoy1",
  cbuBancoProvincia: "0140189503520652854459",
  paypalLink: "https://paypal.me" + "/unpibesinfuturo",
  whatsappNumber: "5491162745156",
};

export function CfgCounterBanner() {
  const [count, setCount] = useState(84950);

  useEffect(() => {
    const fast = setInterval(() => {
      setCount((prev) => (prev < 85230 ? prev + 7 : prev));
    }, 30);
    const live = setInterval(() => {
      setCount((prev) => (prev >= 85230 ? prev + 1 : prev));
    }, 6500);
    return () => {
      clearInterval(fast);
      clearInterval(live);
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-5 pt-6 pb-12">
      <div className="text-xs font-bold tracking-widest uppercase text-cyan-400 mb-2">
        COUNTER-STRIKE 1.6
      </div>
      <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
        MI CFG
      </h2>
      <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
        La configuración que uso actualmente y logro ganarles a todos es esta.
      </p>

      <a
        href="#catalogo"
        className="flex items-center justify-between gap-4 bg-[#090d11] hover:bg-[#0d1319] border border-cyan-500/30 rounded-2xl p-5 shadow-[0_0_35px_rgba(6,182,212,0.12)] transition group"
      >
        <div className="flex items-center gap-4">
          <div className="w-11 h-13 bg-blue-600 rounded-lg flex flex-col items-center justify-center text-white font-black text-[11px] shadow-md group-hover:scale-105 transition">
            <span>📄</span>
            <span>CFG</span>
          </div>
          <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
            zfacun2.cfg
          </span>
        </div>

        <div className="text-right">
          <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">
            +{count.toLocaleString("es-AR")}
          </div>
          <div className="text-[10px] sm:text-xs font-bold tracking-widest text-zinc-400 uppercase">
            DESCARGAS
          </div>
        </div>
      </a>
    </div>
  );
}

export function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "¡Hola! 👋 Soy el asistente IA de zfacun2. ¿Tenés dudas sobre qué CFG elegir o cómo pagar? ¡No dudes en escribirme por WhatsApp o Instagram si necesitás ayuda para comprar!",
    },
  ]);

  const quickQuestions = [
    {
      q: "¿Cuál CFG me recomendás?",
      a: "Si jugás en Steam, la más elegida es 'CFG + USERCONFIG & MODELS (STEAM)' ($20). Si buscás el máximo nivel competitivo, elegí 'CONFIG PRIVATE', 'CFG AIMBOT' o 'CFG UNSTOPPABLE'.",
    },
    {
      q: "¿Cómo pago desde Argentina o Europa?",
      a: "Si sos de Argentina podés transferir en pesos directo a mi Banco Provincia (Alias: bitjoy1). Si sos de Europa o el exterior, podés pagar en USD/EUR por PayPal o Tarjeta.",
    },
    {
      q: "¿Cómo pido la Optimización de PC?",
      a: "La optimización ($100 USD internacional o transferencia en pesos argentinos más barata) se hace 100% en vivo por AnyDesk. Escribime por WhatsApp o Instagram para coordinar.",
    },
  ];

  const handleAsk = (q: string, a: string) => {
    setMessages((prev) => [...prev, { from: "user", text: q }, { from: "bot", text: a }]);
  };

  const waHelpUrl =
    "https://wa.me" +
    DATOS_CONTACTO.whatsappNumber +
    "?text=" +
    encodeURIComponent("Hola zfacun2! Necesito ayuda para comprar una CFG.");

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="w-80 sm:w-96 bg-[#0c0c0e] border border-white/15 rounded-2xl shadow-2xl overflow-hidden mb-3">
          <div className="bg-zinc-900 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black text-white">Soporte IA • zfacun2</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white text-sm font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-60 overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl leading-relaxed ${
                  m.from === "bot"
                    ? "bg-white/5 text-zinc-200 border border-white/10"
                    : "bg-white text-black font-semibold ml-6"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-white/10 bg-[#08080a] space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {quickQuestions.map((item) => (
                <button
                  key={item.q}
                  onClick={() => handleAsk(item.q, item.a)}
                  className="text-[11px] bg-white/10 hover:bg-white/20 text-zinc-200 px-2.5 py-1 rounded-lg transition cursor-pointer text-left"
                >
                  {item.q}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={waHelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-[#25D366] hover:bg-[#20bd5a] text-black font-black text-xs py-2.5 rounded-xl transition"
              >
                💬 WhatsApp
              </a>
              <a
                href={"https://instagram.com" + "/zfacun2"}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-gradient-to-r from-pink-500 to-orange-500 hover:opacity-90 text-white font-bold text-xs py-2.5 rounded-xl transition"
              >
                📸 Instagram
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2 bg-white hover:bg-zinc-200 text-black font-black text-xs sm:text-sm px-4 py-3 rounded-full shadow-xl transition cursor-pointer"
      >
        <span>🤖</span>
        <span>{open ? "Cerrar ayuda" : "¿Ayuda para comprar? Chat IA"}</span>
      </button>
    </div>
  );
}

export function PaymentModal({
  product,
  onClose,
}: {
  product: { name: string; price: string } | null;
  onClose: () => void;
}) {
  const [copiedType, setCopiedType] = useState<"alias" | "cbu" | null>(null);

  if (!product) return null;

  const copyText = (text: string, type: "alias" | "cbu") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const waOrderUrl =
    "https://wa.me" +
    DATOS_CONTACTO.whatsappNumber +
    "?text=" +
    encodeURIComponent(
      `Hola zfacun2! Acabo de realizar el pago por: ${product.name} (${product.price}). Te envío mi comprobante:`
    );

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0c0c0f] border border-white/20 rounded-2xl max-w-lg w-full p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white text-lg font-bold cursor-pointer"
        >
          ✕
        </button>

        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
          Finalizar Compra • Entrega Directa
        </span>
        <h3 className="text-xl font-black text-white mt-1">{product.name}</h3>
        <div className="text-sm text-zinc-400 mt-1 mb-5">
          Europa / Exterior: <strong className="text-white">{product.price} USD / EUR</strong> • Argentina: <strong className="text-emerald-400">en Pesos (ARS)</strong>
        </div>

        <div className="space-y-4">
          <div className="bg-sky-950/35 border border-sky-500/40 rounded-xl p-4">
            <div className="text-xs font-black text-sky-300 uppercase tracking-wide mb-1">
              🇦🇷 Argentina (Transferencia en Pesos ARS)
            </div>
            <p className="text-xs text-zinc-300 mb-3 leading-relaxed">
              Transferí en pesos argentinos a <strong>Banco Provincia</strong> (Titular: <strong>{DATOS_CONTACTO.titular}</strong>):
            </p>

            <div className="flex items-center justify-between bg-black/70 border border-white/15 rounded-lg px-3 py-2 mb-2">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase">Alias Banco Provincia</div>
                <div className="text-xs font-mono font-bold text-white">{DATOS_CONTACTO.aliasBancoProvincia}</div>
              </div>
              <button
                onClick={() => copyText(DATOS_CONTACTO.aliasBancoProvincia, "alias")}
                className="text-[11px] bg-sky-500 hover:bg-sky-400 text-black font-black px-3 py-1.5 rounded cursor-pointer"
              >
                {copiedType === "alias" ? "✓ ¡Copiado!" : "Copiar Alias"}
              </button>
            </div>

            <div className="flex items-center justify-between bg-black/70 border border-white/15 rounded-lg px-3 py-2">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase">CBU Banco Provincia</div>
                <div className="text-xs font-mono font-bold text-white">{DATOS_CONTACTO.cbuBancoProvincia}</div>
              </div>
                            <button
                onClick={() => copyText(DATOS_CONTACTO.cbuBancoProvincia, "cbu")}
                className="text-[11px] bg-white/15 hover:bg-white/25 text-white font-bold px-3 py-1.5 rounded cursor-pointer"
              >
                {copiedType === "cbu" ? "✓ ¡Copiado!" : "Copiar CBU"}
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/15 rounded-xl p-4">
            <div className="text-xs font-black text-amber-400 uppercase tracking-wide mb-1">
              🇪🇺 🌎 Europe & International (USD / EUR)
            </div>
            <p className="text-xs text-zinc-300 mb-3 leading-relaxed">
              Pay safely in <strong>USD or EUR</strong> with <strong>PayPal</strong> or <strong>Credit / Debit Card</strong>:
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <a
                href={DATOS_CONTACTO.paypalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold text-xs py-2.5 px-3 rounded-lg transition"
              >
                Pagar con PayPal →
              </a>
              <a
                href={"https://payhip.com" + "/zfacun2"}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-white hover:bg-zinc-200 text-black font-black text-xs py-2.5 px-3 rounded-lg transition"
              >
                Tarjeta Débito / Crédito →
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-500/15 to-orange-500/15 border border-white/20 rounded-xl p-4 text-center">
            <div className="text-xs font-black text-white mb-1">
              📩 Reclamá tu CFG al instante
            </div>
            <p className="text-[11px] text-zinc-300 mb-3">
              Al realizar el pago o transferencia, enviame el comprobante por <strong>WhatsApp</strong> o <strong>Instagram</strong> para entregarte tu CFG al momento:
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-black text-xs py-3 px-3 rounded-xl transition shadow-lg"
              >
                💬 Enviar por WhatsApp →
              </a>
              <a
                href={"https://instagram.com" + "/zfacun2"}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:opacity-90 text-white font-black text-xs py-3 px-3 rounded-xl transition shadow-lg"
              >
                📸 Enviar por Instagram →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

