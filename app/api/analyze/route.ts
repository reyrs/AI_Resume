import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { resume, role } = await req.json();

    if (!resume) {
      return NextResponse.json(
        { error: "Resume kosong" },
        { status: 400 }
      );
    }

    const prompt = `
Kamu adalah HR professional.

Analisa CV untuk posisi ${role}.

Berikan output dalam format jelas:

ATS Score: (0-100)

Kelebihan:
- ...

Kekurangan:
- ...

Saran:
- ...

Perbaikan Summary:
...

CV:
${resume}
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Tidak ada response dari AI";

    return NextResponse.json({ result: text });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}