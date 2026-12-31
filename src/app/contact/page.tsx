import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { SITE_INFO } from "@/data/dqrs";

export const metadata: Metadata = {
  title: "Contact DQRS",
  description: `Official email, campus location at ${SITE_INFO.collegeName}, and support information for the Department of Qur’an and Related Sciences (DQRS).`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT THE DEPARTMENT"
        title="Get in Touch with DQRS"
        description={`Official email and campus details for the ${SITE_INFO.fullName} at ${SITE_INFO.collegeName}, ${SITE_INFO.locationShort}.`}
      />
      <ContactSection showHeader={false} />
    </>
  );
}
