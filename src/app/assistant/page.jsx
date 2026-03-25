import AssistantChat from '../components/AssistantChat';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "AI Assistant | KP23's Blog",
  description: 'Tro ly AI cho khach cua KP23 Blog su dung RAG va streaming.',
};

export default function AssistantPage() {
  return <AssistantChat />;
}
