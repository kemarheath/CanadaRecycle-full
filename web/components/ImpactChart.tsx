import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { ImpactResponse } from '../types';

interface ImpactChartProps {
  data: ImpactResponse;
}

const ImpactChart: React.FC<ImpactChartProps> = ({ data }) => {
  const chartData = [
    {
      name: 'CO2 Saved',
      value: data.co2SavedKg,
      unit: 'kg',
      color: '#27BB36'
    },
    {
      name: 'Metals',
      value: data.preciousMetalsGrams,
      unit: 'g',
      color: '#F59E0B' // Gold-ish color for precious metals
    },
    {
      name: 'Toxic Prevented',
      value: data.toxicWastePreventedKg,
      unit: 'kg',
      color: '#0865CF'
    }
  ];

  return (
    <div className="w-full h-full min-h-[300px] bg-white dark:bg-slate-800 rounded-xl p-4 transition-colors duration-300">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6 text-center">Estimated Environmental Impact</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-slate-700" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }} 
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            contentStyle={{ 
              borderRadius: '8px', 
              border: 'none', 
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              backgroundColor: '#fff',
            }}
            itemStyle={{ color: '#374151' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={50}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ImpactChart;