/**
 * @deprecated Import `amMessages` from `@dechasaejara/react` or `@dechasaejara/react/messages/am.json`.
 */
import type { DeepPartialAgencyMessages } from "../types.js";
import am from "./locales/am.json";

export const amMessages = am;

export const amMessagesExample = am satisfies DeepPartialAgencyMessages;
