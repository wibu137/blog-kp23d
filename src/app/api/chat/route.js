import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    // Lấy toàn bộ lịch sử tin nhắn từ request body
    const { messages } = await req.json();

    // Lấy tin nhắn cuối cùng của người dùng
    const userMessage = messages[messages.length - 1];

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini', // Sử dụng model mới hơn và tiết kiệm hơn
      messages: [
        { role: 'system', content: 'Bạn là một trợ lý AI hữu ích cho blog KP23.' },
        ...messages, // Gửi toàn bộ lịch sử chat để AI có ngữ cảnh
      ],
    });

    return NextResponse.json({ message: completion.choices[0].message });
  } catch (error) {
    console.error('Lỗi từ API chat:', error);
    return NextResponse.json({ error: 'Lỗi server AI' }, { status: 500 });
  }
}