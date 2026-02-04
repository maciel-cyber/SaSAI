'use client';

import { useState } from 'react';

export default function Home() {
  const [texto, setTexto] = useState('');
  const [resposta, setResposta] = useState('');

  async function resumir() {
    const res = await fetch('/api/resumir', {
      method: 'POST',
      body: JSON.stringify({ texto }),
      headers: { 'Content-Type': 'application/json' }
    });
    const dados = await res.json();
    setResposta(dados.resumo || dados.error);
  }

  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Resumidor de Texto com IA</h1>
      <p>Cola o texto aqui e clica pra resumir.</p>
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={6}
        cols={50}
        placeholder="Escreve qualquer coisa..."
        style={{ margin: '10px 0' }}
      />
      <br />
      <button onClick={resumir} style={{ padding: '8px 16px' }}>Resumir</button>
      <br /><br />
      <p><strong>Resumo:</strong> {resposta}</p>
    </main>
  );
}