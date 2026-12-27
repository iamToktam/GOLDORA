import {
  braceletChains,
  fontStyles,
  goldColors,
  NAME_PERSONALIZATION_FEE,
  necklaceChains,
  plateShapes,
} from "../data/customization.js";

export function createBraceletState() {
  return { chain: braceletChains[0], charms: [] };
}

export function createNecklaceState() {
  return {
    chain: necklaceChains[0],
    plate: plateShapes[0],
    name: "",
    font: fontStyles[0],
    gold: goldColors[0],
  };
}

export function braceletReducer(state, action) {
  switch (action.type) {
    case "selectChain":
      return { ...state, chain: action.chain };
    case "addCharm":
      return { ...state, charms: [...state.charms, action.charm] };
    case "removeCharm":
      return {
        ...state,
        charms: state.charms.filter((charm) => charm.id !== action.id),
      };
    case "moveCharm": {
      const index = state.charms.findIndex((charm) => charm.id === action.id);
      const targetIndex = index + action.direction;
      if (index < 0 || targetIndex < 0 || targetIndex >= state.charms.length) {
        return state;
      }
      const charms = [...state.charms];
      [charms[index], charms[targetIndex]] = [charms[targetIndex], charms[index]];
      return { ...state, charms };
    }
    case "reset":
      return createBraceletState();
    default:
      return state;
  }
}

export function necklaceReducer(state, action) {
  switch (action.type) {
    case "selectChain":
      return { ...state, chain: action.chain };
    case "selectPlate":
      return { ...state, plate: action.plate };
    case "setName":
      return { ...state, name: action.name };
    case "selectFont":
      return { ...state, font: action.font };
    case "selectGold":
      return { ...state, gold: action.gold };
    case "reset":
      return createNecklaceState();
    default:
      return state;
  }
}

export function getBraceletPrice(state) {
  return (
    state.chain.price +
    state.charms.reduce((total, charm) => total + charm.price, 0)
  );
}

export function getNecklacePrice(state) {
  const personalization = state.name.trim() ? NAME_PERSONALIZATION_FEE : 0;
  return (
    state.chain.price +
    state.plate.price +
    personalization +
    state.gold.priceModifier
  );
}

export function getChainStyle(chain) {
  switch (chain.style) {
    case "figaro":
      return { strokeWidth: 7, dashArray: "20 5 7 5" };
    case "cuban":
      return { strokeWidth: 10, dashArray: "26 4" };
    case "mesh":
      return { strokeWidth: 4, dashArray: "2 4" };
    default:
      return { strokeWidth: 5, dashArray: undefined };
  }
}

export function getCharmName(charm) {
  return charm.shape === "letter" ? `Letter ${charm.letter}` : charm.name;
}
