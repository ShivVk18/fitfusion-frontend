import type { Dish } from "../food";

/**
 * Reads a photo of a mess menu and returns the dishes on it.
 * Not built yet. The screens only call this when NEXT_PUBLIC_FEATURE_MENU_SCAN
 * is "true", so a real version can replace the body without any UI change.
 */
export type ScanMenu = (image: Blob) => Promise<Dish[]>;

export const scanMenu: ScanMenu = async () => {
  throw new Error("Menu scan is not available yet");
};
