import { AppMock, ChatMock, FlowMock, WebsiteMock } from "@/components/visuals/ServiceMocks";
import type { ServiceSlug } from "@/content";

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
