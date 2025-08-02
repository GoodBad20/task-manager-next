import Head from 'next/head'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [tasks, setTasks] = useState<string[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) fetchTasks(user.id)
    })
  }, [])

  const fetchTasks = async (userId: string) => {
    const { data, error } = await supabase
      .from('tasks')
      .select('content')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (data) {
      const taskList = data.map((task: any) => task.content)
      setTasks(taskList)
    }
  }

  const handleAddTask = async () => {
    if (!input.trim() || !user) return

    const { data, error } = await supabase
      .from('tasks')
      .insert([{ content: input, user_id: user.id }])

    if (error) {
      console.error('Insert error:', error)
      return
    }

    setInput('')
    fetchTasks(user.id)
  }

  return (
    <>
      <Head>
        <title>Dashboard - Task Manager</title>
      </Head>
      <main className="min-h-screen bg-white px-8 py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">📦 Your Tasks</h1>

        {/* FORM */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter new task"
            className="border border-gray-300 px-4 py-2 rounded w-full"
          />
          <button
            onClick={handleAddTask}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Add
          </button>
        </div>

        {/* LIST TASK */}
        <ul className="space-y-2">
          {tasks.map((task, index) => (
            <li key={index} className="border p-3 rounded bg-gray-50">
              ✅ {task}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
