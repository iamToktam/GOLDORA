import { fontStyles } from "./customization.js";

export const giftBoxStyles = [
  {
    id: "classic",
    name: "Classic Box",
    description: "A structured keepsake box with a fitted lid.",
    price: 60,
  },
  {
    id: "velvet",
    name: "Velvet Tray",
    description: "A soft-lined tray for a delicate presentation.",
    price: 85,
  },
  {
    id: "ribbon",
    name: "Ribbon Box",
    description: "A traditional box finished with a silk ribbon.",
    price: 75,
  },
];

export const giftBoxColors = [
  {
    id: "ivory",
    name: "Ivory",
    value: "#e7dcc9",
    interiorValue: "#f6efe5",
    textValue: "#20221f",
    priceModifier: 0,
  },
  {
    id: "champagne",
    name: "Champagne",
    value: "#c5a46a",
    interiorValue: "#e7d4ae",
    textValue: "#20221f",
    priceModifier: 10,
  },
  {
    id: "blush",
    name: "Blush",
    value: "#d5b09e",
    interiorValue: "#eed8cc",
    textValue: "#20221f",
    priceModifier: 15,
  },
  {
    id: "ink",
    name: "Ink",
    value: "#292c28",
    interiorValue: "#3d403a",
    textValue: "#faf8f3",
    priceModifier: 20,
  },
];

export const giftCardStyles = [
  {
    id: "classic",
    name: "Classic Ivory",
    value: "#faf8f3",
    textValue: "#20221f",
    accentValue: "#b28e52",
    price: 0,
  },
  {
    id: "champagne",
    name: "Champagne",
    value: "#e4d3b3",
    textValue: "#20221f",
    accentValue: "#8c6b3c",
    price: 15,
  },
  {
    id: "ink",
    name: "Ink",
    value: "#292c28",
    textValue: "#faf8f3",
    accentValue: "#c5a46a",
    price: 20,
  },
];

export const giftSteps = [
  { id: "jewelry", label: "Jewelry", title: "Choose your jewelry" },
  { id: "box", label: "Gift box", title: "Choose the presentation" },
  { id: "engraving", label: "Engraving", title: "Make the lid personal" },
  { id: "card", label: "Gift card", title: "Add a personal note" },
  { id: "review", label: "Review", title: "Your gift, complete" },
];

export const engravingStyles = fontStyles;
export const GIFT_ENGRAVING_MAX = 24;
export const GIFT_RECIPIENT_MAX = 40;
export const GIFT_MESSAGE_MAX = 240;
export const GIFT_ENGRAVING_FEE = 45;
export const GIFT_CARD_PERSONALIZATION_FEE = 20;
