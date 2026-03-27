"use client";
import { useState, useRef, useEffect } from "react";
import {
  RiChat1Fill,
  RiCloseFill,
  RiSendPlaneFill,
  RiRobot2Fill,
} from "react-icons/ri";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Chào bạn, tôi là trợ lý AI của KP23. Tôi có thể giúp gì cho bạn?",
    },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      setMessages((prev) => [...prev, data.message]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Xin lỗi, đã có lỗi xảy ra.'}]);
    } finally {
      setLoading(false);
    }
  };

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      {/* Nút mở chat */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 bg-black text-white p-3 rounded-full z-50 shadow-lg hover:scale-110 transition-transform"
      >
        {open ? <RiCloseFill size={24} /> : <RiChat1Fill size={24} />}
      </button>

      {/* Chat box */}
      {open && (
        <div className="fixed bottom-20 right-5 w-80 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl flex flex-col z-50 animate-fade-in-up">
          {/* Header */}
          <div className="bg-black text-white p-3 rounded-t-2xl flex items-center gap-2">
            <RiRobot2Fill />
            <span className="font-semibold">Chat KP23</span>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-3 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-lg max-w-[85%] text-sm ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white ml-auto"
                    : "bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
                }`}
              >
                {msg.content}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          {loading && (
            <div className="p-3 text-sm text-gray-500">
              <i>Trợ lý đang gõ...</i>
            </div>
          )}

          {/* Input */}
          <div className="p-2 border-t flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
              className="flex-1 border p-2 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Nhập tin nhắn..."
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 text-white p-2 rounded-lg disabled:opacity-50"
              disabled={loading}
            >
              Gửi
            </button>
          </div>
        </div>
      )}
    </>
  );
}