import { fontStyles } from "./customization.js";

export const giftBoxStyles = [
  {
    id: "classic",
    name: "جعبه کلاسیک",
    description: "جعبه یادبود ساختاریافته با درب دقیق.",
    price: 60,
  },
  {
    id: "velvet",
    name: "سینی مخملی",
    description: "سینی با آستر نرم برای ارائه ظریف.",
    price: 85,
  },
  {
    id: "ribbon",
    name: "جعبه روبانی",
    description: "جعبه سنتی با روبان ابریشمی.",
    price: 75,
  },
];

export const giftBoxColors = [
  {
    id: "ivory",
    name: "عاجی",
    value: "#e7dcc9",
    interiorValue: "#f6efe5",
    textValue: "#20221f",
    priceModifier: 0,
  },
  {
    id: "champagne",
    name: "شامپاین",
    value: "#c5a46a",
    interiorValue: "#e7d4ae",
    textValue: "#20221f",
    priceModifier: 10,
  },
  {
    id: "blush",
    name: "بلش",
    value: "#d5b09e",
    interiorValue: "#eed8cc",
    textValue: "#20221f",
    priceModifier: 15,
  },
  {
    id: "ink",
    name: "مرکبی",
    value: "#292c28",
    interiorValue: "#3d403a",
    textValue: "#faf8f3",
    priceModifier: 20,
  },
];

export const giftCardStyles = [
  {
    id: "classic",
    name: "عاجی کلاسیک",
    value: "#faf8f3",
    textValue: "#20221f",
    accentValue: "#b28e52",
    price: 0,
  },
  {
    id: "champagne",
    name: "شامپاین",
    value: "#e4d3b3",
    textValue: "#20221f",
    accentValue: "#8c6b3c",
    price: 15,
  },
  {
    id: "ink",
    name: "مرکبی",
    value: "#292c28",
    textValue: "#faf8f3",
    accentValue: "#c5a46a",
    price: 20,
  },
];

export const giftSteps = [
  { id: "jewelry", label: "زیور", title: "زیور خود را انتخاب کنید" },
  { id: "box", label: "جعبه هدیه", title: "ارائه را انتخاب کنید" },
  { id: "engraving", label: "حکاکی", title: "درب را شخصی کنید" },
  { id: "card", label: "کارت هدیه", title: "یادداشت شخصی بیفزایید" },
  { id: "review", label: "بررسی", title: "هدیه شما کامل است" },
];

export const engravingStyles = fontStyles;
export const GIFT_ENGRAVING_MAX = 24;
export const GIFT_RECIPIENT_MAX = 40;
export const GIFT_MESSAGE_MAX = 240;
export const GIFT_ENGRAVING_FEE = 45;
export const GIFT_CARD_PERSONALIZATION_FEE = 20;
