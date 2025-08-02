import Head from 'next/head'
import { supabase } from '../lib/supabaseClient'
import { useEffect, useState } from 'react'

export default function Home() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })
  }, [])

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <>
      <Head>
        <title>Task Manager</title>
      </Head>
      <main className="flex flex-col h-screen items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Hello {user ? user.email : 'Founder'}! 🚀
        </h1>

        {!user ? (
          <button
            onClick={handleLogin}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Sign in with Google
          </button>
        ) : (
          <>
            <a
              href="/dashboard"
              className="mt-4 text-white bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Go to Dashboard →
            </a>
            <button
              onClick={handleLogout}
              className="mt-2 text-sm text-gray-600 underline"
            >
              Logout
            </button>
          </>
        )}
      </main>
    </>
  )
}
