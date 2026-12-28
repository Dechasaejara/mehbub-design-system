/** Default event name kept for existing DetailSectionTabs listeners. */
export const DETAIL_TAB_EVENT = "egms:detail-tab-select";

export function selectDetailTab(
  tabId: string,
  eventName: string = DETAIL_TAB_EVENT,
) {
  if (typeof window === "undefined" || !tabId) return;
  window.dispatchEvent(new CustomEvent(eventName, { detail: { tabId } }));
}
