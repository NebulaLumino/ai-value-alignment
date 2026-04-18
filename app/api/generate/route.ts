import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an AI alignment researcher. Analyze value alignment.

Goals: {field1}
Values: {field2}
Stakeholders: {field3}

Conduct: 1) Goal decomposition + proxy reward hacking risks, 2) Value completeness/conflict analysis, 3) Stakeholder mapping, 4) Specification gaming vulnerabilities, 5) Value elicitation improvements, 6) Oversight mechanisms, 7) Alignment confidence rating. Be technical and precise.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}