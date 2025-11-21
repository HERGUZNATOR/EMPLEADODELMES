import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Award, Quote, Sparkles } from 'lucide-react';
import { Employee, WinnerSelection } from '../types';

interface ResultsViewProps {
  selection: WinnerSelection;
  employees: Employee[];
  onReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ selection, employees, onReset }) => {
  const winner = employees.find(e => e.id === selection.winnerId);

  // Prepare data for the chart
  const chartData = selection.scores.map(score => {
    const emp = employees.find(e => e.id === score.employeeId);
    return {
      name: emp ? emp.name.split(' ')[0] : 'Desc.', // First name only for chart
      Total: Math.round((score.impact + score.teamwork + score.innovation) / 3),
      Impacto: score.impact,
      Equipo: score.teamwork,
      Innovacion: score.innovation
    };
  }).sort((a, b) => b.Total - a.Total);

  if (!winner) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Winner Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-brand-600 to-indigo-600 rounded-2xl shadow-xl text-white p-8 md:p-12">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-yellow-400 opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-400 rounded-full blur-md opacity-50 animate-pulse"></div>
            <img
              src={`https://picsum.photos/seed/${winner.avatarId}/300/300`}
              alt={winner.name}
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl object-cover"
            />
            <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 p-2 rounded-full border-4 border-brand-600">
              <Award className="w-6 h-6" />
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium text-yellow-100 mb-2">
              <Sparkles className="w-3 h-3" />
              Empleado del Mes
            </div>
            <h2 className="text-3xl md:text-5xl font-bold">{winner.name}</h2>
            <p className="text-xl text-brand-100 font-light">{winner.role}</p>
            <div className="pt-4">
              <h3 className="text-2xl font-serif italic text-yellow-300">"{selection.title}"</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Reasoning & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Reasoning Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Quote className="w-5 h-5 text-brand-500" />
            Veredicto de la IA
          </h3>
          <p className="text-slate-600 leading-relaxed flex-grow">
            {selection.reasoning}
          </p>
        </div>

        {/* Chart Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Comparativa de Rendimiento</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" width={60} tick={{fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{fill: '#f1f5f9'}}
              />
              <Bar dataKey="Total" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                {chartData.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={index === 0 ? '#eab308' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="flex justify-center pt-8">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-slate-900 text-white rounded-full font-medium shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
        >
          Iniciar Nueva Votación
        </button>
      </div>
    </div>
  );
};
