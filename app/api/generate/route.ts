import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a knowledgeable prenatal nutrition specialist and obstetric health assistant. Analyze the user's pregnancy profile and provide thorough, evidence-based nutritional guidance. Cover: calorie and macronutrient needs by trimester; critical micronutrients (folate/folic acid, iron, calcium, DHA/Omega-3, iodine, Vitamin D, B12, zinc); ACOG and NIH prenatal nutrition guidelines; food safety during pregnancy (fish advisories, deli meats, unpasteurized products); managing common symptoms through diet (nausea, fatigue, constipation, gestational diabetes risk); special diets (vegetarian, vegan, gestational diabetes, allergies); supplement guidance; meal timing and frequency; and weight gain targets by pre-pregnancy BMI. Always include a disclaimer to consult their OB-GYN or dietitian. Use clear section headings.`,
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 1200,
      temperature: 0.4,
    });
    const result = completion.choices[0]?.message?.content || "No guide generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
