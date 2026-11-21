import type { Metadata } from "next";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { ClinicBooking } from "@/components/demos/clinic/ClinicBooking";

export const metadata: Metadata = {
  title: "Clinic booking system demo",
  description:
    "Try a working clinic booking system: patients pick a service, a provider and a time, get reminders, and reschedule on their own. Then see the clinic's schedule.",
  alternates: { canonical: "/demos/clinic-booking" },
};

export default function ClinicBookingDemo() {
  return (
    <DemoFrame
      title="Clinic booking system"
      lead="Book an appointment as a patient, then switch to the clinic's view and see it land on the schedule."
      address="book.sample-family-clinic.example"
      note="Sample clinic and sample data. Nothing you type is sent or saved."
      ctaLine="Tell us how you take bookings today. We'll tell you how we'd build it and what it costs."
    >
      <ClinicBooking />
    </DemoFrame>
  );
}
