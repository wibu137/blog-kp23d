import AssistantChat from '../components/AssistantChat';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "AI Assistant | KP23's Blog",
  description:
    "Trợ lý AI nội bộ của KP23's Blog sử dụng RAG, streaming và conversation memory.",
};

export default function AssistantPage() {
  return <AssistantChat />;
}
