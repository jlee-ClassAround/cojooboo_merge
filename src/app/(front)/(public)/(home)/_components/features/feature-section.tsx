import { getCachedSiteSetting } from "@/queries/global/site-setting";
import { FeatureContainer } from "./feature-container";

export async function FeatureSection() {
  const siteSetting = await getCachedSiteSetting();

  return <FeatureContainer siteSetting={siteSetting} />;
}
