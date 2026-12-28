import { toPersianDigits } from "./format";
import {
  giftBoxColors,
  giftBoxStyles,
  giftCardStyles,
  giftSteps,
  GIFT_CARD_PERSONALIZATION_FEE,
  GIFT_ENGRAVING_FEE,
  GIFT_ENGRAVING_MAX,
  GIFT_MESSAGE_MAX,
  GIFT_RECIPIENT_MAX,
  engravingStyles,
} from "../data/gift.js";
import { getBraceletPrice, getCharmName, getNecklacePrice } from "./customization.js";

export function createGiftState() {
  return {
    jewelryType: "bracelet",
    boxStyle: giftBoxStyles[0],
    boxColor: giftBoxColors[0],
    engraving: "",
    engravingFont: engravingStyles[0],
    includeCard: true,
    recipient: "",
    message: "",
    cardStyle: giftCardStyles[0],
    step: 0,
  };
}

export function giftReducer(state, action) {
  switch (action.type) {
    case "selectJewelry":
      return { ...state, jewelryType: action.jewelryType };
    case "selectBoxStyle":
      return { ...state, boxStyle: action.boxStyle };
    case "selectBoxColor":
      return { ...state, boxColor: action.boxColor };
    case "setEngraving":
      return { ...state, engraving: action.value };
    case "selectEngravingFont":
      return { ...state, engravingFont: action.font };
    case "setCardIncluded":
      return { ...state, includeCard: action.includeCard };
    case "setRecipient":
      return { ...state, recipient: action.value };
    case "setMessage":
      return { ...state, message: action.value };
    case "selectCardStyle":
      return { ...state, cardStyle: action.cardStyle };
    case "setStep": {
      const step = Math.max(0, Math.min(action.step, giftSteps.length - 1));
      return { ...state, step };
    }
    case "reset":
      return createGiftState();
    default:
      return state;
  }
}

export function getGiftPriceBreakdown(gift, bracelet, necklace) {
  const jewelry =
    gift.jewelryType === "name-necklace"
      ? getNecklacePrice(necklace)
      : getBraceletPrice(bracelet);
  const box = gift.boxStyle.price + gift.boxColor.priceModifier;
  const engraving = gift.engraving.trim() ? GIFT_ENGRAVING_FEE : 0;
  const cardPersonalization =
    gift.includeCard && (gift.recipient.trim() || gift.message.trim())
      ? GIFT_CARD_PERSONALIZATION_FEE
      : 0;
  const card = gift.includeCard ? gift.cardStyle.price + cardPersonalization : 0;

  return {
    jewelry,
    box,
    engraving,
    card,
    total: jewelry + box + engraving + card,
  };
}

export function getJewelryDescription(gift, bracelet, necklace) {
  if (gift.jewelryType === "name-necklace") {
    const details = [
      necklace.chain.name,
      necklace.plate.name,
      necklace.name.trim(),
      necklace.font.name,
      necklace.gold.name,
    ].filter(Boolean);
    return `گردنبند اسمی · ${details.join(" · ")}`;
  }

  const charms = bracelet.charms.length
    ? bracelet.charms.map(getCharmName).join(", ")
    : "بدون آویز";
  return `دستبند · ${bracelet.chain.name} · ${charms}`;
}

export function getCharacterLimitError(value, max, label) {
  return value.length > max ? `${label} باید ${toPersianDigits(max)} کاراکتر یا کمتر باشد.` : "";
}

export function getEngravingError(value) {
  return getCharacterLimitError(value, GIFT_ENGRAVING_MAX, "حکاکی");
}

export function getRecipientError(value) {
  return getCharacterLimitError(value, GIFT_RECIPIENT_MAX, "نام گیرنده");
}

export function getMessageError(value) {
  return getCharacterLimitError(value, GIFT_MESSAGE_MAX, "پیام هدیه");
}
