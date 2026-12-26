"use client";

import { useReducer, useRef, useState } from "react";
import { braceletChains, charmOptions } from "@/data/customization";
import {
  braceletReducer,
  createBraceletState,
  getBraceletPrice,
  getCharmName,
} from "@/lib/customization";
import { formatPrice } from "@/lib/format";
import BraceletPreview from "./BraceletPreview";
import ChainSelector from "./ChainSelector";
import CharmShape from "./CharmShape";
import PriceSummary from "./PriceSummary";

export default function BraceletDesigner() {
  const [state, dispatch] = useReducer(braceletReducer, undefined, createBraceletState);
  const [letter, setLetter] = useState("A");
  const nextCharmId = useRef(0);
  const price = getBraceletPrice(state);

  function addCharm(option) {
    if (option.id === "letter" && !letter) return;
    const id = `charm-${nextCharmId.current++}`;
    dispatch({
      type: "addCharm",
      charm: {
        ...option,
        id,
        ...(option.id === "letter" ? { letter } : {}),
      },
    });
  }

  function resetDesign() {
    dispatch({ type: "reset" });
    setLetter("A");
    nextCharmId.current = 0;
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="order-2 space-y-10 lg:order-1">
        <ChainSelector
          options={braceletChains}
          selected={state.chain}
          onChange={(chain) => dispatch({ type: "selectChain", chain })}
          legend="1 · Choose your bracelet chain"
        />

        <section aria-labelledby="charm-palette-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne">2 · Add charms</p>
              <h2 id="charm-palette-title" className="mt-3 font-serif text-3xl text-ink">Make it yours</h2>
            </div>
            <span className="text-xs text-muted">{state.charms.length} charms</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            Add a charm to see it move onto your live bracelet preview.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {charmOptions.map((option) => {
              const count = state.charms.filter((charm) => charm.shape === option.shape).length;
              const disabled = option.id === "letter" && !letter;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-label={`Add ${option.name.toLowerCase()} charm`}
                  disabled={disabled}
                  onClick={() => addCharm(option)}
                  className="border border-line p-4 text-center transition-colors hover:border-champagne hover:bg-champagne/5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <svg viewBox="-32 -32 64 64" aria-hidden="true" className="mx-auto h-12 w-12">
                    <CharmShape shape={option.shape} letter={letter} color="#b28e52" />
                  </svg>
                  <span className="mt-3 block font-serif text-xl text-ink">{option.name}</span>
                  <span className="mt-1 block text-[0.62rem] text-muted">+ {formatPrice(option.price)}</span>
                  {count > 0 ? (
                    <span className="mt-2 block text-[0.58rem] uppercase tracking-[0.14em] text-champagne">
                      Added ×{count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-3 border border-line p-4 sm:flex-row sm:items-center">
            <label htmlFor="charm-letter" className="text-xs text-ink">Letter for next charm</label>
            <input
              id="charm-letter"
              value={letter}
              onChange={(event) => setLetter(event.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 1))}
              maxLength={1}
              autoComplete="off"
              className="h-11 w-20 border border-line bg-ivory text-center font-serif text-2xl uppercase text-ink outline-none focus:border-champagne"
            />
            <span className="text-xs leading-5 text-muted">Choose A–Z, then select Letter above.</span>
          </div>
        </section>

        <section aria-labelledby="added-charms-title" className="border-t border-line pt-8">
          <div className="flex items-end justify-between gap-4">
            <h2 id="added-charms-title" className="font-serif text-3xl text-ink">Your charms</h2>
            <span className="text-xs text-muted">{state.charms.length} selected</span>
          </div>
          {state.charms.length === 0 ? (
            <p className="mt-5 text-sm leading-6 text-muted">No charms yet. Your chain is ready for a first detail.</p>
          ) : (
            <ol className="mt-5 space-y-3">
              {state.charms.map((charm, index) => {
                const label = getCharmName(charm);
                return (
                  <li key={charm.id} className="flex flex-col gap-4 border border-line bg-cream/40 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <svg viewBox="-32 -32 64 64" aria-hidden="true" className="h-10 w-10 shrink-0">
                        <CharmShape shape={charm.shape} letter={charm.letter} color="#b28e52" />
                      </svg>
                      <div>
                        <p className="font-serif text-xl text-ink">{label}</p>
                        <p className="mt-1 text-xs text-muted">{formatPrice(charm.price)}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                      <button
                        type="button"
                        aria-label={`Move ${label} left`}
                        disabled={index === 0}
                        onClick={() => dispatch({ type: "moveCharm", id: charm.id, direction: -1 })}
                        className="h-9 w-9 border border-line text-ink transition-colors hover:border-champagne hover:text-champagne disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${label} right`}
                        disabled={index === state.charms.length - 1}
                        onClick={() => dispatch({ type: "moveCharm", id: charm.id, direction: 1 })}
                        className="h-9 w-9 border border-line text-ink transition-colors hover:border-champagne hover:text-champagne disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        →
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${label}`}
                        onClick={() => dispatch({ type: "removeCharm", id: charm.id })}
                        className="border border-line px-3 py-2 text-[0.62rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-champagne hover:text-champagne"
                      >
                        Remove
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
        <BraceletPreview chain={state.chain} charms={state.charms} />
        <PriceSummary price={price} onReset={resetDesign}>
          <dl className="space-y-3 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Chain</dt>
              <dd className="text-right text-ink">{state.chain.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Charms</dt>
              <dd className="max-w-[65%] text-right leading-5 text-ink">
                {state.charms.length ? state.charms.map((charm) => getCharmName(charm)).join(" · ") : "None yet"}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">
            Chain {formatPrice(state.chain.price)} + charms {formatPrice(price - state.chain.price)}
          </p>
        </PriceSummary>
      </div>
    </div>
  );
}
