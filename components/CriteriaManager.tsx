import React, { useState } from 'react';
import { Settings, Plus, Trash2, Info } from 'lucide-react';
import { EvaluationCriteria } from '../types';

interface CriteriaManagerProps {
  criteria: EvaluationCriteria[];
  onAdd: (criteria: EvaluationCriteria) => void;
  onRemove: (id: string) => void;
}

export const CriteriaManager: React.FC<CriteriaManagerProps> = ({ criteria, onAdd, onRemove }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description) return;

    onAdd({
      id: crypto.randomUUID(),
      name,
      description
    });
    setName('');
    setDescription('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-brand-600" />
            Nuevo Criterio
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Define las áreas clave que los empleados deben considerar al nominar a sus colegas.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Criterio</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm placeholder-slate-400"
                placeholder="Ej. Innovación Constante"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm placeholder-slate-400 min-h-[100px]"
                placeholder="Explica qué comportamiento se busca..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Añadir Criterio
            </button>
          </form>
        </div>
      </div>

      {/* List */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
             <h2 className="text-lg font-semibold text-slate-800">Criterios Activos</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {criteria.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                No hay criterios definidos. Añade uno para comenzar.
              </div>
            ) : (
              criteria.map((item) => (
                <div key={item.id} className="p-6 flex items-start gap-4 group hover:bg-slate-50 transition-colors">
                  <div className="bg-brand-100 p-2 rounded-lg">
                    <Info className="w-5 h-5 text-brand-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-medium text-slate-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                    title="Eliminar criterio"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};