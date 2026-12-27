"use client";

import { giftSteps } from "@/data/gift";
import {
  getEngravingError,
  getGiftPriceBreakdown,
  getMessageError,
  getRecipientError,
} from "@/lib/gift";
import { formatPrice } from "@/lib/format";
import GiftBoxStep from "./GiftBoxStep";
import GiftCardStep from "./GiftCardStep";
import GiftEngravingStep from "./GiftEngravingStep";
import GiftJewelryStep from "./GiftJewelryStep";
import GiftPackagePreview from "./GiftPackagePreview";
import GiftReviewStep from "./GiftReviewStep";
import { useCustomization } from "./CustomizationProvider";

export default function GiftFlow() {
  const { bracelet, necklace, gift, giftDispatch, resetGift } = useCustomization();
  const pricing = getGiftPriceBreakdown(gift, bracelet, necklace);
  const step = gift.step;
  const currentStep = giftSteps[step];
  const engravingError = getEngravingError(gift.engraving);
  const recipientError = gift.includeCard ? getRecipientError(gift.recipient) : "";
  const messageError = gift.includeCard ? getMessageError(gift.message) : "";
  const canContinue =
    step === 2
      ? !engravingError
      : step === 3
        ? !recipientError && !messageError
        : true;

  function goToStep(nextStep) {
    giftDispatch({ type: "setStep", step: nextStep });
  }

  function continueFlow() {
    if (canContinue) goToStep(step + 1);
  }

  return (
    <div className="mt-10">
      <nav aria-label="Gift customization steps">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {giftSteps.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => goToStep(index)}
                disabled={index > step}
                aria-current={index === step ? "step" : undefined}
                className={`flex w-full items-center gap-2 min-h-12 border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${index === step ? "border-champagne bg-champagne/10 text-ink" : "border-line bg-ivory text-muted-dark hover:border-champagne/60 hover:text-ink"}`}
              >
                <span className="text-[0.55rem] tracking-[0.14em] text-champagne-dark">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[0.62rem] uppercase tracking-[0.12em]">{item.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-12">
        <div className="order-2 lg:order-1">
          <section aria-labelledby="gift-step-title" className="soft-panel p-6 sm:p-8">
            <p className="eyebrow text-champagne-dark">Step {step + 1} of {giftSteps.length}</p>
            <h2 id="gift-step-title" className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">{currentStep.title}</h2>
            <div className="mt-6">
              {step === 0 ? <GiftJewelryStep gift={gift} bracelet={bracelet} necklace={necklace} dispatch={giftDispatch} /> : null}
              {step === 1 ? <GiftBoxStep gift={gift} dispatch={giftDispatch} /> : null}
              {step === 2 ? <GiftEngravingStep gift={gift} dispatch={giftDispatch} /> : null}
              {step === 3 ? <GiftCardStep gift={gift} dispatch={giftDispatch} /> : null}
              {step === 4 ? (
                <GiftReviewStep
                  gift={gift}
                  bracelet={bracelet}
                  necklace={necklace}
                  pricing={pricing}
                  onEdit={goToStep}
                />
              ) : null}
            </div>
          </section>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goToStep(step - 1)}
              disabled={step === 0}
              className="min-h-12 border border-line bg-ivory px-5 py-3 text-[0.62rem] uppercase tracking-[0.16em] text-ink transition-colors hover:border-champagne hover:text-champagne-dark disabled:cursor-not-allowed disabled:opacity-30"
            >
              ← Back
            </button>
            {step < giftSteps.length - 1 ? (
              <button
                type="button"
                onClick={continueFlow}
                disabled={!canContinue}
                className="min-h-12 border border-ink bg-ink px-5 py-3 text-[0.62rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-champagne-dark hover:border-champagne-dark disabled:cursor-not-allowed disabled:opacity-30"
              >
                Continue →
              </button>
            ) : (
              <span className="inline-flex min-h-12 items-center border border-champagne/50 bg-champagne/10 px-5 text-[0.62rem] uppercase tracking-[0.16em] text-champagne-dark">Demo complete</span>
            )}
          </div>
          {!canContinue ? (
            <p role="alert" className="mt-4 text-xs leading-5 text-error">Please correct the highlighted field before continuing.</p>
          ) : null}
        </div>

        <div className="order-1 lg:order-2 lg:sticky lg:top-6">
          <div className="preview-frame">
            <GiftPackagePreview gift={gift} bracelet={bracelet} necklace={necklace} />
          </div>
          <aside className="mt-4 border border-line bg-cream/65 p-5 sm:p-6" aria-label="Gift price summary">
            <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-champagne-dark">Estimated total demo price</p>
                <p className="mt-2 text-xs text-muted-dark">Jewelry, packaging, and personalization</p>
              </div>
              <p aria-live="polite" aria-atomic="true" className="shrink-0 font-serif text-4xl text-ink">{formatPrice(pricing.total)}</p>
            </div>
            <button
              type="button"
              onClick={resetGift}
              className="mt-5 min-h-12 w-full border border-ink px-4 py-3 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Reset gift design
            </button>
            <p className="mt-3 text-[0.62rem] leading-5 text-muted-dark">Resets the jewelry and packaging selections. No order will be placed.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
