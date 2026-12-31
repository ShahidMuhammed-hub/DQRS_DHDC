import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EventsArchiveClient } from "@/components/EventsArchiveClient";

export const metadata: Metadata = {
  title: "Events & Programmes",
  description:
    "Verified academic symposia, Qur’anic learning sessions, scholarly gatherings, and programme spotlights at the Department of Qur’an and Related Sciences (DQRS).",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="NEWS & EVENTS ARCHIVE"
        title="Departmental Events & Programmes"
        description="Verified academic symposia, Qur’anic learning sessions, scholarly gatherings, and departmental programme spotlights at DQRS."
      />
      <EventsArchiveClient />
    </>
  );
}
