import { SmoothScroll } from "@/components/SmoothScroll";
import { Glass } from "@/components/Glass";
import { ScrollMotion } from "@/components/ScrollMotion";
import { ReviewMode } from "@/components/ReviewMode";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { ConsentBanner } from "@/components/ConsentBanner";
import { SiteDataProvider } from "@/components/SiteData";
import { siteDataOf } from "@/data/content";
import { getContent } from "@/lib/cms";

/** Every public page: the CMS's lists for client components (useSite), then the site-wide widgets. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDataProvider data={siteDataOf(await getContent())}>
      {children}
      <SmoothScroll />
      <ScrollMotion />
      <ReviewMode />
      <WhatsAppChat />
      <ConsentBanner />
      <Glass />
    </SiteDataProvider>
  );
}
