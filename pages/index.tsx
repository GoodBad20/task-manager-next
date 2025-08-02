import Head from 'next/head'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Link from 'next/link'

export default function Home() {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser({
          id: user.id,
          email: user.email ?? '',
        })
      }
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
            <Link href="/dashboard">
              <span className="mt-4 text-white bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 transition inline-block text-center">
                Go to Dashboard →
              </span>
            </Link>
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
