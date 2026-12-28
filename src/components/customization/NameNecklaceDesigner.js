"use client";

import {
  fontStyles,
  goldColors,
  NAME_PERSONALIZATION_FEE,
  necklaceChains,
  plateShapes,
} from "@/data/customization";
import { getNecklacePrice } from "@/lib/customization";
import { formatNumber, formatPrice } from "@/lib/format";
import ChainSelector from "./ChainSelector";
import NameNecklacePreview from "./NameNecklacePreview";
import PackageGiftButton from "./PackageGiftButton";
import PendantShape from "./PendantShape";
import PriceSummary from "./PriceSummary";
import { useCustomization } from "./CustomizationProvider";

export default function NameNecklaceDesigner() {
  const { necklace: state, necklaceDispatch: dispatch } = useCustomization();
  const price = getNecklacePrice(state);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
      <div className="order-2 space-y-10 lg:order-1">
        <ChainSelector
          options={necklaceChains}
          selected={state.chain}
          onChange={(chain) => dispatch({ type: "selectChain", chain })}
          legend="۱ · زنجیر گردنبند خود را انتخاب کنید"
        />

        <fieldset>
          <legend className="text-[14px] font-medium text-champagne-dark">
            ۲ · قاب آویز خود را انتخاب کنید
          </legend>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {plateShapes.map((plate) => {
              const isSelected = state.plate.id === plate.id;
              return (
                <button
                  key={plate.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: "selectPlate", plate })}
                  className={`border bg-ivory p-3 text-center ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
                >
                  <svg viewBox="-100 -70 200 140" aria-hidden="true" className="mx-auto h-14 w-24">
                    <PendantShape shape={plate.id} color={isSelected ? "#a78657" : "#c3a36d"} />
                  </svg>
                  <span className="mt-2 block font-serif text-ink card-title">{plate.name}</span>
                  <span className="mt-1 block text-[14px] text-muted-dark">{formatPrice(plate.price)}</span>
                  {isSelected ? <span className="mt-2 block text-[14px] text-champagne-dark">انتخاب‌شده</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor="necklace-name" className="text-[14px] font-medium text-champagne-dark">
            ۳ · نام روی آویز
          </label>
          <input
            id="necklace-name"
            value={state.name}
            onChange={(event) => dispatch({ type: "setName", name: event.target.value.slice(0, 12) })}
            maxLength={12}
            autoComplete="off"
            placeholder="مثلاً آمارا"
            aria-describedby="necklace-name-help"
            className="mt-5 min-h-12 w-full border border-line bg-ivory px-4 py-4 font-serif text-2xl text-ink placeholder:text-muted-dark focus:border-champagne"
          />
          <div className="mt-2 flex justify-between gap-4 text-[14px] text-muted-dark">
            <span id="necklace-name-help">حداکثر ۱۲ کاراکتر</span>
            <span>{formatNumber(state.name.length)}/{formatNumber(12)}</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-[14px] font-medium text-champagne-dark">۴ · فونت را انتخاب کنید</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {fontStyles.map((font) => {
              const isSelected = state.font.id === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: "selectFont", font })}
                  className={`border bg-ivory p-4 text-start ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
                >
                  <span className="block font-serif text-3xl text-ink" style={{ fontFamily: font.family }}>Aa</span>
                  <span className="mt-2 block text-[14px] text-ink">{font.name}</span>
                  {isSelected ? <span className="mt-2 block text-[14px] text-champagne-dark">انتخاب‌شده</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[14px] font-medium text-champagne-dark">۵ · طلای خود را انتخاب کنید</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {goldColors.map((gold) => {
              const isSelected = state.gold.id === gold.id;
              return (
                <button
                  key={gold.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: "selectGold", gold })}
                  className={`flex items-center gap-3 border bg-ivory p-4 text-start ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
                >
                  <span className="h-8 w-8 shrink-0 rounded-full border border-ink/15" style={{ backgroundColor: gold.value }} />
                  <span>
                    <span className="block text-[14px] text-ink">{gold.name}</span>
                    <span className="mt-1 block text-[14px] text-muted-dark">
                      {gold.priceModifier ? `+ ${formatPrice(gold.priceModifier)}` : "شامل"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="order-1 lg:order-2 lg:sticky lg:top-6">
        <div className="preview-frame">
          <NameNecklacePreview
            chain={state.chain}
            plate={state.plate}
            name={state.name}
            font={state.font}
            gold={state.gold}
          />
        </div>
        <PriceSummary price={price} onReset={() => dispatch({ type: "reset" })}>
          <dl className="space-y-3 text-[15px] sm:text-base leading-[1.9]">
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">زنجیر</dt><dd className="text-end text-ink">{state.chain.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">قاب</dt><dd className="text-end text-ink">{state.plate.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">نام</dt><dd className="max-w-[65%] text-end text-ink">{state.name.trim() || "وارد نشده"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">فونت</dt><dd className="text-end text-ink">{state.font.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">طلا</dt><dd className="text-end text-ink">{state.gold.name}</dd></div>
          </dl>
          <div className="mt-4 space-y-2 border-t border-line pt-4 text-[14px] leading-5 text-muted-dark">
            <p>زنجیر + قاب: {formatPrice(state.chain.price + state.plate.price)}</p>
            <p>شخصی‌سازی: {state.name.trim() ? formatPrice(NAME_PERSONALIZATION_FEE) : "نام بیفزایید"}</p>
            {state.gold.priceModifier > 0 ? <p>رنگ طلا: + {formatPrice(state.gold.priceModifier)}</p> : null}
          </div>
        </PriceSummary>
        <PackageGiftButton jewelryType="name-necklace" />
      </div>
    </div>
  );
}
