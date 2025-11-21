import React from 'react';
import { Calendar, Award, User } from 'lucide-react';
import { PastWinner } from '../types';

interface HistoryViewProps {
  history: PastWinner[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history }) => {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
        <Calendar className="w-12 h-12 mb-2 opacity-50" />
        <p className="text-lg font-medium">No hay historial disponible</p>
        <p className="text-sm">Los ganadores guardados aparecerán aquí.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
      {history.map((winner) => (
        <div key={winner.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
          <div className="h-24 bg-gradient-to-r from-brand-500 to-brand-700 relative">
            <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {winner.date}
            </div>
          </div>
          <div className="px-6 pb-6 relative">
            <div className="flex justify-center -mt-12 mb-4">
              <img
                src={`https://picsum.photos/seed/${winner.avatarId}/150/150`}
                alt={winner.name}
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover bg-white"
              />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-900">{winner.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{winner.role}</p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-100 text-sm font-medium">
                <Award className="w-4 h-4 text-yellow-500" />
                {winner.title}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};