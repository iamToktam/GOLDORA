"use client";

import {
  fontStyles,
  goldColors,
  NAME_PERSONALIZATION_FEE,
  necklaceChains,
  plateShapes,
} from "@/data/customization";
import { getNecklacePrice } from "@/lib/customization";
import { formatPrice } from "@/lib/format";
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
    <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="order-2 space-y-10 lg:order-1">
        <ChainSelector
          options={necklaceChains}
          selected={state.chain}
          onChange={(chain) => dispatch({ type: "selectChain", chain })}
          legend="1 · Choose your necklace chain"
        />

        <fieldset>
          <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            2 · Choose your pendant plate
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
                  className={`border p-3 text-center transition-colors ${
                    isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"
                  }`}
                >
                  <svg viewBox="-100 -70 200 140" aria-hidden="true" className="mx-auto h-14 w-24">
                    <PendantShape shape={plate.id} color={isSelected ? "#b28e52" : "#c5a46a"} />
                  </svg>
                  <span className="mt-2 block font-serif text-xl text-ink">{plate.name}</span>
                  <span className="mt-1 block text-[0.62rem] text-muted-dark">{formatPrice(plate.price)}</span>
                  {isSelected ? <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.14em] text-champagne-dark">Selected</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor="necklace-name" className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            3 · Name on pendant
          </label>
          <input
            id="necklace-name"
            value={state.name}
            onChange={(event) => dispatch({ type: "setName", name: event.target.value.slice(0, 12) })}
            maxLength={12}
            autoComplete="off"
            placeholder="e.g. Amara"
            aria-describedby="necklace-name-help"
            className="mt-5 min-h-11 w-full border border-line bg-transparent px-4 py-4 font-serif text-2xl text-ink placeholder:text-muted-dark focus:border-champagne"
          />
          <div className="mt-2 flex justify-between gap-4 text-xs text-muted-dark">
            <span id="necklace-name-help">Up to 12 characters</span>
            <span>{state.name.length}/12</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">4 · Choose a font</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {fontStyles.map((font) => {
              const isSelected = state.font.id === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: "selectFont", font })}
                  className={`border p-4 text-left transition-colors ${
                    isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"
                  }`}
                >
                  <span className="block font-serif text-3xl text-ink" style={{ fontFamily: font.family }}>Aa</span>
                  <span className="mt-2 block text-xs text-ink">{font.name}</span>
                  {isSelected ? <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.14em] text-champagne-dark">Selected</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">5 · Choose your gold</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {goldColors.map((gold) => {
              const isSelected = state.gold.id === gold.id;
              return (
                <button
                  key={gold.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: "selectGold", gold })}
                  className={`flex items-center gap-3 border p-4 text-left transition-colors ${
                    isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"
                  }`}
                >
                  <span className="h-8 w-8 shrink-0 rounded-full border border-ink/15" style={{ backgroundColor: gold.value }} />
                  <span>
                    <span className="block text-xs text-ink">{gold.name}</span>
                    <span className="mt-1 block text-[0.58rem] text-muted-dark">
                      {gold.priceModifier ? `+ ${formatPrice(gold.priceModifier)}` : "Included"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="order-1 lg:order-2 lg:sticky lg:top-6">
        <NameNecklacePreview
          chain={state.chain}
          plate={state.plate}
          name={state.name}
          font={state.font}
          gold={state.gold}
        />
        <PriceSummary price={price} onReset={() => dispatch({ type: "reset" })}>
          <dl className="space-y-3 text-xs">
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">Chain</dt><dd className="text-right text-ink">{state.chain.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">Plate</dt><dd className="text-right text-ink">{state.plate.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">Name</dt><dd className="max-w-[65%] text-right text-ink">{state.name.trim() || "Not entered"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">Font</dt><dd className="text-right text-ink">{state.font.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-dark">Gold</dt><dd className="text-right text-ink">{state.gold.name}</dd></div>
          </dl>
          <div className="mt-4 space-y-2 border-t border-line pt-4 text-xs leading-5 text-muted-dark">
            <p>Chain + plate: {formatPrice(state.chain.price + state.plate.price)}</p>
            <p>Personalization: {state.name.trim() ? formatPrice(NAME_PERSONALIZATION_FEE) : "Add a name"}</p>
            {state.gold.priceModifier > 0 ? <p>Gold finish: + {formatPrice(state.gold.priceModifier)}</p> : null}
          </div>
        </PriceSummary>
        <PackageGiftButton jewelryType="name-necklace" />
      </div>
    </div>
  );
}
