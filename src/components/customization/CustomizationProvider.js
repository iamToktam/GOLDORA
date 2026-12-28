"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
} from "react";
import {
  braceletReducer,
  createBraceletState,
  createNecklaceState,
  necklaceReducer,
} from "@/lib/customization";
import { createGiftState, giftReducer } from "@/lib/gift";

const CustomizationContext = createContext(null);

export function CustomizationProvider({ children }) {
  const [bracelet, braceletDispatch] = useReducer(
    braceletReducer,
    undefined,
    createBraceletState,
  );
  const [necklace, necklaceDispatch] = useReducer(
    necklaceReducer,
    undefined,
    createNecklaceState,
  );
  const [gift, giftDispatch] = useReducer(giftReducer, undefined, createGiftState);
  const nextCharmId = useRef(0);

  const addBraceletCharm = useCallback((option, letter) => {
    if (option.id === "letter" && !letter) return;
    const id = `charm-${nextCharmId.current++}`;
    braceletDispatch({
      type: "addCharm",
      charm: {
        ...option,
        id,
        ...(option.id === "letter" ? { letter } : {}),
      },
    });
  }, []);

  const selectGiftJewelry = useCallback((jewelryType) => {
    giftDispatch({ type: "selectJewelry", jewelryType });
    giftDispatch({ type: "setStep", step: 0 });
  }, []);

  const resetGift = useCallback(() => {
    braceletDispatch({ type: "reset" });
    necklaceDispatch({ type: "reset" });
    giftDispatch({ type: "reset" });
    nextCharmId.current = 0;
  }, []);

  const value = useMemo(
    () => ({
      bracelet,
      necklace,
      gift,
      braceletDispatch,
      necklaceDispatch,
      giftDispatch,
      addBraceletCharm,
      selectGiftJewelry,
      resetGift,
    }),
    [
      bracelet,
      necklace,
      gift,
      braceletDispatch,
      necklaceDispatch,
      giftDispatch,
      addBraceletCharm,
      selectGiftJewelry,
      resetGift,
    ],
  );

  return (
    <CustomizationContext.Provider value={value}>
      {children}
    </CustomizationContext.Provider>
  );
}

export function useCustomization() {
  const context = useContext(CustomizationContext);
  if (!context) {
    throw new Error("useCustomization باید داخل CustomizationProvider استفاده شود");
  }
  return context;
}
