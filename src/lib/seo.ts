export const SITE_URL = "https://srtaserifa.es";
export const HOME_OG_IMAGE = "/og-home.png";
export const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/srtaserifa/";

export function absoluteAssetUrl(asset: string) {
  return new URL(asset, SITE_URL).href;
}
