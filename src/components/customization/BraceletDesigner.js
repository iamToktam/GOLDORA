"use client";

import { useState } from "react";
import { braceletChains, charmOptions } from "@/data/customization";
import { getBraceletPrice, getCharmName } from "@/lib/customization";
import { formatNumber, formatPrice } from "@/lib/format";
import BraceletPreview from "./BraceletPreview";
import ChainSelector from "./ChainSelector";
import CharmShape from "./CharmShape";
import PackageGiftButton from "./PackageGiftButton";
import PriceSummary from "./PriceSummary";
import { useCustomization } from "./CustomizationProvider";

export default function BraceletDesigner() {
  const {
    bracelet: state,
    braceletDispatch: dispatch,
    addBraceletCharm,
  } = useCustomization();
  const [letter, setLetter] = useState("A");
  const price = getBraceletPrice(state);

  function addCharm(option) {
    addBraceletCharm(option, letter);
  }

  function resetDesign() {
    dispatch({ type: "reset" });
    setLetter("A");
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
      <div className="order-2 space-y-10 lg:order-1">
        <ChainSelector
          options={braceletChains}
          selected={state.chain}
          onChange={(chain) => dispatch({ type: "selectChain", chain })}
          legend="۱ · زنجیر دستبند خود را انتخاب کنید"
        />

        <section aria-labelledby="charm-palette-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-champagne-dark">۲ · آویز بیفزایید</p>
              <h2 id="charm-palette-title" className="mt-3 font-serif text-ink section-title">آن را مال خود کنید</h2>
            </div>
            <span className="shrink-0 text-[14px] text-muted-dark">{formatNumber(state.charms.length)} آویز</span>
          </div>
          <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
            یک آویز بیفزایید تا حرکت آن را در پیش‌نمایش تعاملی دستبند ببینید.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {charmOptions.map((option) => {
              const count = state.charms.filter((charm) => charm.shape === option.shape).length;
              const disabled = option.id === "letter" && !letter;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-label={`افزودن ${option.name} آویز`}
                  disabled={disabled}
                  onClick={() => addCharm(option)}
                  className="border border-line bg-ivory p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  <svg viewBox="-32 -32 64 64" aria-hidden="true" className="mx-auto h-12 w-12">
                    <CharmShape shape={option.shape} letter={letter} color="#a78657" />
                  </svg>
                  <span className="mt-3 block font-serif text-ink card-title">{option.name}</span>
                  <span className="mt-1 block text-[14px] text-muted-dark">+ {formatPrice(option.price)}</span>
                  {count > 0 ? (
                    <span className="mt-2 block text-[14px] text-champagne-dark">
                      انتخاب‌شده ×{formatNumber(count)}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <div className="soft-panel mt-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <label htmlFor="charm-letter" className="text-[14px] text-ink">حرف برای آویز بعدی</label>
            <input
              id="charm-letter"
              value={letter}
              onChange={(event) => setLetter(event.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 1))}
              maxLength={1}
              autoComplete="off"
              dir="ltr"
              aria-describedby="charm-letter-help"
              className="h-11 w-20 border border-line bg-ivory text-center font-serif text-2xl text-ink focus:border-champagne"
            />
            <span id="charm-letter-help" className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">حروف انگلیسی را انتخاب کنید، سپس حرف دلخواه را از بخش بالا برگزینید.</span>
          </div>
        </section>

        <section aria-labelledby="added-charms-title" className="border-t border-line pt-8">
          <div className="flex items-end justify-between gap-4">
            <h2 id="added-charms-title" className="font-serif text-ink section-title">آویزهای شما</h2>
            <span className="text-[14px] text-muted-dark">{formatNumber(state.charms.length)} انتخاب‌شده</span>
          </div>
          {state.charms.length === 0 ? (
            <p className="empty-state mt-5 p-5 text-muted-dark text-[15px] sm:text-base leading-[1.9]">هنوز آویزی انتخاب نشده است. زنجیر شما آماده است؛ نخستین آویز را اضافه کنید.</p>
          ) : (
            <ol className="mt-5 space-y-3">
              {state.charms.map((charm, index) => {
                const label = getCharmName(charm);
                return (
                  <li key={charm.id} className="flex flex-col gap-4 border border-line bg-cream/40 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <svg viewBox="-32 -32 64 64" aria-hidden="true" className="h-10 w-10 shrink-0">
                        <CharmShape shape={charm.shape} letter={charm.letter} color="#a78657" />
                      </svg>
                      <div>
                        <p className="font-serif text-ink card-title">{label}</p>
                        <p className="mt-1 text-[14px] text-muted-dark">{formatPrice(charm.price)}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:ms-auto">
                      <button
                        type="button"
                        aria-label={`جابه‌جایی ${label} به قبل`}
                        disabled={index === 0}
                        onClick={() => dispatch({ type: "moveCharm", id: charm.id, direction: -1 })}
                        className="h-11 w-11 border border-line text-ink transition-colors hover:border-champagne hover:text-champagne-dark disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        →
                      </button>
                      <button
                        type="button"
                        aria-label={`جابه‌جایی ${label} به بعد`}
                        disabled={index === state.charms.length - 1}
                        onClick={() => dispatch({ type: "moveCharm", id: charm.id, direction: 1 })}
                        className="h-11 w-11 border border-line text-ink transition-colors hover:border-champagne hover:text-champagne-dark disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${label}`}
                        onClick={() => dispatch({ type: "removeCharm", id: charm.id })}
                        className="min-h-11 border border-line px-3 py-3 text-[14px] text-muted-dark transition-colors hover:border-champagne hover:text-champagne-dark"
                      >
                        حذف
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>

      <div className="order-1 lg:order-2 lg:sticky lg:top-6">
        <div className="preview-frame">
          <BraceletPreview chain={state.chain} charms={state.charms} />
        </div>
        <PriceSummary price={price} onReset={resetDesign}>
          <dl className="space-y-3 text-[15px] sm:text-base leading-[1.9]">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-dark">زنجیر</dt>
              <dd className="text-end text-ink">{state.chain.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-dark">آویزها</dt>
              <dd className="max-w-[65%] text-end leading-5 text-ink">
                {state.charms.length ? state.charms.map((charm) => getCharmName(charm)).join(" · ") : "هنوز نیست"}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-line pt-4 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
            زنجیر {formatPrice(state.chain.price)} + آویز {formatPrice(price - state.chain.price)}
          </p>
        </PriceSummary>
        <PackageGiftButton jewelryType="bracelet" />
      </div>
    </div>
  );
}
