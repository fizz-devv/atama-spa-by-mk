"use client";

import { useState } from "react";
import { Mail, Copy, Check, Gift } from "lucide-react";
import { GIFT_PRESETS, SPA_INFO } from "@/data/spa";

type DeliveryMethod = "retrait" | "pdf";

export function GiftVoucherAssistant() {
  const [selectedPreset, setSelectedPreset] = useState<string>(
    GIFT_PRESETS[0].label
  );
  const [customAmount, setCustomAmount] = useState<string>("75");
  const [delivery, setDelivery] = useState<DeliveryMethod>("pdf");
  const [copied, setCopied] = useState(false);

  const isCustomAmount = selectedPreset === GIFT_PRESETS[0].label;

  const chosenLabel = isCustomAmount
    ? `un bon cadeau d'un montant libre de ${customAmount.trim() || "..."} €`
    : `un bon cadeau pour le soin « ${selectedPreset} »`;

  const deliverySentence =
    delivery === "pdf"
      ? "Je souhaite recevoir le bon imprimable (PDF) par e-mail après règlement par virement bancaire."
      : "Je souhaite venir retirer le bon cadeau directement au spa à Montpellier.";

  const emailSubject = `Demande de bon cadeau — Atama Spa by Mk`;
  const generatedMessage = [
    "Bonjour Morgane et Kheira,",
    "",
    `Je souhaiterais commander ${chosenLabel}.`,
    deliverySentence,
    "",
    "Pouvez-vous m'indiquer vos disponibilités ou vos coordonnées bancaires pour finaliser la commande ?",
    "",
    "Merci par avance,",
  ].join("\n");

  const mailtoUrl = `mailto:${SPA_INFO.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(generatedMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8">
      <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#9E513A]">
        <Gift className="h-4 w-4" aria-hidden="true" />
        Préparer votre demande de bon cadeau
      </div>
      <p className="mt-2 text-sm text-[#695D56]">
        Sélectionnez une formule et le mode de remise pour préparer directement
        votre e-mail ou un message prêt à copier pour Instagram (
        {SPA_INFO.instagramHandle}).
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div>
            <label
              htmlFor="gift-formula"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#231C18]"
            >
              1. Choisir le format ou le soin
            </label>
            <select
              id="gift-formula"
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E5D9CA] bg-[#FAF6F0] px-4 py-3 text-sm text-[#231C18] focus:border-[#9E513A] focus:outline-none"
            >
              {GIFT_PRESETS.map((preset) => (
                <option key={preset.label} value={preset.label}>
                  {preset.label} ({preset.detail})
                </option>
              ))}
            </select>
          </div>

          {isCustomAmount && (
            <div>
              <label
                htmlFor="gift-amount"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#231C18]"
              >
                Montant souhaité (€)
              </label>
              <input
                id="gift-amount"
                type="number"
                min={20}
                step={5}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#E5D9CA] bg-[#FAF6F0] px-4 py-3 text-sm text-[#231C18] focus:border-[#9E513A] focus:outline-none"
                placeholder="Ex. 75"
              />
            </div>
          )}

          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#231C18]">
              2. Mode de remise souhaité
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDelivery("pdf")}
                className={`rounded-xl border px-4 py-3 text-left text-xs transition-colors ${
                  delivery === "pdf"
                    ? "border-[#9E513A] bg-[#FAF6F0] font-medium text-[#231C18]"
                    : "border-[#E5D9CA] bg-[#FFFDF9] text-[#695D56] hover:border-[#C98B74]"
                }`}
              >
                <span className="block text-sm text-[#231C18]">
                  Bon PDF par e-mail
                </span>
                <span className="mt-0.5 block text-[11px] text-[#695D56]">
                  Envoi à réception du virement
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDelivery("retrait")}
                className={`rounded-xl border px-4 py-3 text-left text-xs transition-colors ${
                  delivery === "retrait"
                    ? "border-[#9E513A] bg-[#FAF6F0] font-medium text-[#231C18]"
                    : "border-[#E5D9CA] bg-[#FFFDF9] text-[#695D56] hover:border-[#C98B74]"
                }`}
              >
                <span className="block text-sm text-[#231C18]">
                  Retrait au spa
                </span>
                <span className="mt-0.5 block text-[11px] text-[#695D56]">
                  Espèces, chèque ou virement
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#E5D9CA] bg-[#FAF6F0] p-5 lg:col-span-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#695D56]">
              Message généré
            </p>
            <pre className="mt-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#231C18]">
              {generatedMessage}
            </pre>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={mailtoUrl}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9E513A] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Envoyer par e-mail
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#231C18] transition-colors hover:border-[#C98B74]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
                  Copié
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
                  Copier le message
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
