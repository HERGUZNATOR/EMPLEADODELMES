import React, { useState } from 'react';
import { Plus, Briefcase, User, Star } from 'lucide-react';
import { Employee } from '../types';

interface EmployeeFormProps {
  onAdd: (employee: Omit<Employee, 'id' | 'avatarId'>) => void;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [achievements, setAchievements] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role || !achievements) return;

    onAdd({ name, role, achievements });
    setName('');
    setRole('');
    setAchievements('');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Plus className="w-5 h-5 text-brand-600" />
        Nuevo Candidato
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm placeholder-slate-400 transition-colors"
              placeholder="Ej. Ana García"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Cargo</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Briefcase className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm placeholder-slate-400"
              placeholder="Ej. Desarrollador Senior"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Logros del Mes</label>
          <div className="relative">
            <div className="absolute top-3 left-3 pointer-events-none">
              <Star className="h-4 w-4 text-slate-400" />
            </div>
            <textarea
              value={achievements}
              onChange={(e) => setAchievements(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm placeholder-slate-400 min-h-[100px]"
              placeholder="Describe los logros principales, proyectos completados o feedback recibido..."
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
        >
          Añadir a la Lista
        </button>
      </form>
    </div>
  );
};