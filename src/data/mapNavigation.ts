export const mapNavigationEvent='red-map:navigate'
export interface MapNavigationDetail { siteId?: string; routeTag?: string }
export function navigateMap(detail:MapNavigationDetail){window.dispatchEvent(new CustomEvent<MapNavigationDetail>(mapNavigationEvent,{detail}))}
