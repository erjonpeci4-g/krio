import type { Metadata } from "next";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { ClientPortal } from "@/components/demos/portal/ClientPortal";

export const metadata: Metadata = {
  title: "Client portal demo",
  description:
    "Try a client portal for a renovation company: clients see progress, approve changes, message the team, share files and pay invoices. Then see the business side.",
  alternates: { canonical: "/demos/client-portal" },
};

export default function ClientPortalDemo() {
  return (
    <DemoFrame
      title="Client portal"
      lead="Sign in as a client of a renovation company. Check progress, approve a change, send a message or pay an invoice. Then switch to the business side and post an update."
      address="portal.sample-renovations.example"
      note="Sample business and sample data. Nothing you type or upload is sent or saved, and no payment is taken."
      ctaLine="Tell us what your clients keep emailing you about. We'll tell you how a portal would handle it and what it costs."
    >
      <ClientPortal />
    </DemoFrame>
  );
}
