import type { Metadata } from "next";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { Receptionist } from "@/components/demos/receptionist/Receptionist";

export const metadata: Metadata = {
  title: "AI receptionist demo",
  description:
    "Try an AI receptionist for a plumbing company: it answers questions, books visits and passes calls to the team, day and night. Then see the business inbox.",
  alternates: { canonical: "/demos/ai-receptionist" },
};

export default function AiReceptionistDemo() {
  return (
    <DemoFrame
      title="AI receptionist"
      lead="Chat as a customer of a plumbing company. Ask a question or book a plumber, then switch to the business inbox and see your chat summed up."
      address="sample-plumbing.example"
      note="Sample business. In this demo the replies follow a script and nothing is sent or saved. A real build answers with AI that knows your business."
      ctaLine="Tell us which questions you answer every day. We'll tell you how an AI receptionist would handle them and what it costs."
    >
      <Receptionist />
    </DemoFrame>
  );
}
