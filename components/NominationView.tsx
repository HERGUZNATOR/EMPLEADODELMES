import React, { useState } from 'react';
import { UserPlus, Send, CheckCircle2, XCircle, Ghost } from 'lucide-react';
import { EvaluationCriteria, Nomination, Employee } from '../types';

interface NominationViewProps {
  criteria: EvaluationCriteria[];
  nominations: Nomination[];
  onNominate: (nomination: Nomination) => void;
  onApprove: (nomination: Nomination) => void;
  onReject: (id: string) => void;
}

export const NominationView: React.FC<NominationViewProps> = ({
  criteria,
  nominations,
  onNominate,
  onApprove,
  onReject
}) => {
  const [nomineeName, setNomineeName] = useState('');
  const [candidateRole, setCandidateRole] = useState('');
  const [justification, setJustification] = useState('');
  const [selectedCriteria, setSelectedCriteria] = useState(criteria[0]?.id || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomineeName || !justification) return;

    onNominate({
      id: crypto.randomUUID(),
      candidateName: nomineeName,
      candidateRole,
      justification,
      criteriaId: selectedCriteria,
      timestamp: Date.now()
    });

    // Reset form
    setNomineeName('');
    setCandidateRole('');
    setJustification('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Nomination Form */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-brand-100 p-2 rounded-full">
               <Ghost className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Nominación Anónima</h2>
              <p className="text-xs text-slate-500">Tus datos no serán revelados</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Colega</label>
              <input
                type="text"
                value={nomineeName}
                onChange={(e) => setNomineeName(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                placeholder="Ej. Juan Pérez"
                required
              />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Cargo</label>
                <input
                    type="text"
                    value={candidateRole}
                    onChange={(e) => setCandidateRole(e.target.value)}
                    className="block w-full px-3 py-2 border border-slate-300 rounded-lg sm:text-sm"
                    placeholder="Opcional"
                />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Categoría Principal</label>
              <select
                value={selectedCriteria}
                onChange={(e) => setSelectedCriteria(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                disabled={criteria.length === 0}
              >
                {criteria.length === 0 ? <option>No hay criterios definidos</option> : 
                  criteria.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))
                }
              </select>
              {criteria.length > 0 && (
                  <p className="text-xs text-slate-500 mt-1">
                      {criteria.find(c => c.id === selectedCriteria)?.description}
                  </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">¿Por qué lo merece?</label>
              <textarea
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm min-h-[100px]"
                placeholder="Describe sus acciones, impacto y actitud..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={criteria.length === 0}
              className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar Nominación
            </button>
          </form>
        </div>
      </div>

      {/* Nominations Inbox (Admin View) */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
            <div>
                <h2 className="text-lg font-semibold text-slate-800">Buzón de Nominaciones</h2>
                <p className="text-sm text-slate-500">Aprueba nominaciones para añadirlas a la evaluación mensual</p>
            </div>
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium">
                {nominations.length} Pendientes
            </span>
          </div>
          
          <div className="divide-y divide-slate-100 overflow-y-auto max-h-[600px]">
            {nominations.length === 0 ? (
              <div className="p-12 text-center text-slate-400 flex flex-col items-center">
                <UserPlus className="w-12 h-12 mb-3 opacity-20" />
                <p>No hay nominaciones pendientes</p>
              </div>
            ) : (
              nominations.map((nom) => {
                const criterion = criteria.find(c => c.id === nom.criteriaId);
                return (
                  <div key={nom.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-slate-900 text-lg">{nom.candidateName}</h3>
                            {nom.candidateRole && (
                                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                    {nom.candidateRole}
                                </span>
                            )}
                        </div>
                        
                        {criterion && (
                            <div className="text-xs font-medium text-brand-600 uppercase tracking-wider mb-2">
                                Nominado por: {criterion.name}
                            </div>
                        )}
                        
                        <p className="text-slate-600 text-sm bg-white border border-slate-200 p-3 rounded-lg italic">
                          "{nom.justification}"
                        </p>
                      </div>

                      <div className="flex md:flex-col gap-2 justify-center">
                        <button
                          onClick={() => onApprove(nom)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium shadow-sm"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Aprobar
                        </button>
                        <button
                          onClick={() => onReject(nom.id)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors text-sm font-medium"
                        >
                          <XCircle className="w-4 h-4" />
                          Rechazar
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};