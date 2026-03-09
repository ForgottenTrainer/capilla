"use client"

import { useEffect, useState } from 'react'
import ActivityTable from '../components/ActivityTable'
import UsersTable from '../components/UserTable'
import Cards from './components/Cards'
import BarChartSoft from './components/Chart'

interface StatCard {
  title: string
  value: number
}

const Dashboards = () => {
  const [stats, setStats] = useState<StatCard[]>([])
  const [users, setUsers] = useState([])
  const [activities, setActivities] = useState([])
  const [chart, setChart] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const url = `${process.env.NEXT_PUBLIC_DATABASE_URL}/api/dashboard`
        const token = localStorage.getItem("token")

        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        })

        const data = await res.json()

        setStats(data.stats)
        setUsers(data.users)
        setActivities(data.activities)
        setChart(data.chart)

      } catch (error) {
        console.error('Error cargando dashboard', error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (loading) {
    return <div className="p-6 text-slate-500">Cargando dashboard…</div>
  }

  return (
    <section className="space-y-6">

      {/* Header */}
      <header className="p-4 bg-white border border-slate-200 rounded-lg">
        <h3 className="text-2xl font-semibold text-blue-700">
          Panel de Control
        </h3>
      </header>

      {/* Grid principal */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 px-6">

        {/* Columna izquierda */}
        <div className="lg:col-span-3 space-y-6">

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {stats.map((stat, index) => (
              <Cards key={index} data={stat} />
            ))}
          </div>

          {/* Tablas */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <ActivityTable activities={activities} />
            </div>
            <div className="lg:col-span-3">
              <UsersTable users={users} />
            </div>
          </div>

        </div>

        {/* Sidebar derecha */}
        <aside className="bg-white p-4 rounded-lg shadow-sm">
          {chart && (
            <BarChartSoft labels={chart.labels} data={chart.data} />
          )}
        </aside>

      </div>
    </section>
  )
}

export default Dashboards
