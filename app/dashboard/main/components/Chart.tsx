'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface BarChartSoftProps {
  labels: string[]
  data: number[]
}

export default function BarChartSoft({ labels, data }: BarChartSoftProps) {

  // Convertimos backend → formato Recharts
  const chartData = labels.map((label, index) => ({
    name: label,
    value: data[index] ?? 0,
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4">

      <h3 className="text-sm font-medium text-slate-700 mb-3">
        Actividad semanal
      </h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="name"
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
                fontSize: '12px',
              }}
            />

            <Bar
              dataKey="value"
              fill="#cbd5e1"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
