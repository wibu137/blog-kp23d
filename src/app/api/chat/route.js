import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // model ổn định
      messages: [
        {
          role: "system",
          content: "Bạn là trợ lý AI của blog KP23, trả lời ngắn gọn, dễ hiểu.",
        },
        ...messages,
      ],
    });

    return Response.json({
      message: response.choices[0].message,
    });
  } catch (error) {
    console.error("API ERROR:", error);

    return Response.json(
      { message: { content: "❌ Lỗi server AI" } },
      { status: 500 }
    );
  }
}