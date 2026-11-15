import { AppMock, ChatMock, FlowMock, WebsiteMock } from "./Mocks";
import type { ServiceSlug } from "@/content/site";

/** The animated scene for one service. Place inside a <Stage>. */
export function ServiceMock({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "websites":
      return <WebsiteMock />;
    case "apps":
      return <AppMock />;
    case "ai-assistants":
      return <ChatMock />;
    case "automation":
      return <FlowMock />;
  }
}
