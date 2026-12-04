import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { CookieSettings } from "@/components/legal/CookieSettings";
import { cookieSettings as doc } from "@/data/legal";

export const metadata: Metadata = {
  title: { absolute: `${doc.title} · Citrine Hotels and Resorts` },
  description: doc.description,
  alternates: { canonical: doc.path },
};

export default function Page() {
  return (
    <LegalPage path={doc.path} title={doc.title} summary={doc.summary}>
      <CookieSettings />
    </LegalPage>
  );
}
