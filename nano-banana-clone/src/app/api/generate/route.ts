import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// 配置API路由选项
export const maxDuration = 60; // 60秒超时
export const dynamic = 'force-dynamic';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://nano-banana.com",
    "X-Title": "Nano Banana AI Image Editor",
  },
});

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json();

    console.log("API called with:", {
      hasImage: !!image,
      prompt: prompt?.substring(0, 50),
      imageSize: image?.length
    });

    if (!image || !prompt) {
      console.log("Missing image or prompt");
      return NextResponse.json(
        { error: "Image and prompt are required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      console.error("Missing OPENROUTER_API_KEY");
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    console.log("Calling OpenRouter API...");

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image",
      max_tokens: 500, // 限制输出token数量
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt,
            },
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
    });

    console.log("OpenRouter response full:", JSON.stringify(completion, null, 2));

    const result = completion.choices[0]?.message?.content;
    console.log("Extracted result:", result);

    if (!result) {
      console.log("No content found in API response");
      return NextResponse.json(
        { error: "No analysis content returned from API" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      result: result,
      analysis: result, // The text analysis from Gemini
      originalImage: image, // Return original image for reference
    });

  } catch (error: any) {
    console.error("API Error details:", error);

    // 处理特定的错误类型
    if (error.status === 402) {
      return NextResponse.json(
        { error: "Insufficient credits. The API key has run out of credits. Please add more credits at https://openrouter.ai/settings/keys" },
        { status: 402 }
      );
    }

    if (error.status === 401) {
      return NextResponse.json(
        { error: "Invalid API key. Please check your API configuration." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: `Failed to process image: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}