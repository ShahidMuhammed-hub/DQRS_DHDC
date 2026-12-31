import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryArchiveClient } from "@/components/GalleryArchiveClient";

export const metadata: Metadata = {
  title: "Visual Archives & Gallery",
  description:
    "Authentic campus, recitation, lecture, and inaugural photographs from the Department of Qur’an and Related Sciences (DQRS) at Darul Hidaya Da’wa College.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="VISUAL ARCHIVES"
        title="Life at DQRS — Gallery"
        description="Authentic campus, recitation, lecture, and inaugural photographs from the Department of Qur’an and Related Sciences at Darul Hidaya Da’wa College."
      />
      <GalleryArchiveClient />
    </>
  );
}
