'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Login() {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert('Erro: ' + error.message)
    else window.location.href = '/'
  }

  async function signup() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: 'http://localhost:3000/login' }
    })
    if (error) alert('Erro: ' + error.message)
    else alert('Cadastro ok! Confirme o e-mail.')
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '400px', margin: 'auto' }}>
      <h1>Entrar ou Cadastrar</h1>
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ width: '100%', padding: '10px', margin: '10px 0' }}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ width: '100%', padding: '10px', margin: '10px 0' }}
      />
      <button onClick={login} style={{ padding: '10px', margin: '5px' }}>Entrar</button>
      <button onClick={signup} style={{ padding: '10px', margin: '5px' }}>Cadastrar</button>
    </div>
  )
}