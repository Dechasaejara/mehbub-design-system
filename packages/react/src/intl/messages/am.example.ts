/**
 * Reference Amharic overrides — copy into your app and fill in; not loaded by default.
 */
import type { DeepPartialAgencyMessages } from "../types.js";

export const amMessagesExample = {
  common: {
    loading: "በመጫን ላይ…",
    status: "ሁኔታ",
  },
  grid: {
    search: "ሁሉንም መዝገቦች ፈልግ",
    filters: "ማጣሪያዎች",
    export: "ወደ ውጭ ላክ",
    noResults: "ምንም መዝገብ አልተገኘም",
  },
  admin: {
    errorTitle: "ስህተት ተከስቷል",
    errorRetry: "እንደገና ሞክር",
  },
} satisfies DeepPartialAgencyMessages;
