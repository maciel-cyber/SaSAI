'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [texto, setTexto] = useState<string>('')
  const [resumo, setResumo] = useState<string>('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  async function resumir() {
    const res = await fetch('/api/resumir', {
      method: 'POST',
      body: JSON.stringify({ texto }),
      headers: { 'Content-Type': 'application/json' }
    })
    const { resumo: r } = await res.json()
    setResumo(r)
  }

  if (!user) return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Precisa estar logado</h1>
      <a href="/login" style={{ color: 'blue' }}>Ir para login</a>
    </div>
  )

  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Bem-vindo, {user.email}</h1>
      <textarea
        value={texto}
        onChange={e => setTexto(e.target.value)}
        rows={6}
        cols={50}
        placeholder="Cole seu texto aqui"
      />
      <button onClick={resumir} style={{ padding: '8px 16px', marginLeft: '10px' }}>
        Resumir
      </button>
      {resumo && <p><strong>Resumo:</strong> {resumo}</p>}
    </main>
  )
}