import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 text-gray-800">
        <nav className="bg-indigo-600 text-white p-4 shadow-md">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <a href="/" className="text-xl font-bold">AraAI</a>
            <a href="/login" className="hover:underline">Login</a>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto p-8">
          {children}
        </main>
      </body>
    </html>
  )
}
