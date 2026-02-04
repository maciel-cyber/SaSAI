import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { texto } = await req.json();

    if (!texto) {
      return NextResponse.json({ error: 'Texto não fornecido' }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'user', content: `Resuma esse texto em português, curto e direto: ${texto}` }
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    const resumo = completion.choices[0].message.content;

    return NextResponse.json({ resumo });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro ao chamar a API da OpenAI' }, { status: 500 });
  }
}