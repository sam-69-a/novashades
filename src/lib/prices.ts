import {
  pyramidCantileverPrices,
  curvedPrices,
  fencingPriceByType,
  fabricationPriceByType,
} from "@/lib/site";

/** Public price lists are read-only until a shared, authenticated CMS is configured. */
export function usePrices() {
  return {
    pyramidCantilever: pyramidCantileverPrices,
    curved: curvedPrices,
    fencing: fencingPriceByType,
    fabrication: fabricationPriceByType,
  };
}
