"use client";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { cmsConfigured } from "@/lib/cms/env";

export function Studio() {
  if (!cmsConfigured) return <p style={{ padding: 24, fontFamily: "system-ui" }}>The CMS is not connected yet: set NEXT_PUBLIC_SANITY_PROJECT_ID (docs/cms-setup.md).</p>;
  return <NextStudio config={config} />;
}
