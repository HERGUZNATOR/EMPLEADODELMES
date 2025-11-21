import React from 'react';
import { Employee } from '../types';
import { Trash2, Medal } from 'lucide-react';

interface EmployeeListProps {
  employees: Employee[];
  onRemove: (id: string) => void;
  winnerId?: string;
}

export const EmployeeList: React.FC<EmployeeListProps> = ({ employees, onRemove, winnerId }) => {
  if (employees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
        <Medal className="w-12 h-12 mb-2 opacity-50" />
        <p className="text-sm">No hay candidatos todavía</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {employees.map((employee) => {
        const isWinner = employee.id === winnerId;
        return (
          <div
            key={employee.id}
            className={`relative bg-white rounded-xl p-4 shadow-sm border transition-all hover:shadow-md ${
              isWinner ? 'border-yellow-400 ring-2 ring-yellow-400 bg-yellow-50' : 'border-slate-200'
            }`}
          >
            <div className="flex items-start gap-4">
              <img
                src={`https://picsum.photos/seed/${employee.avatarId}/150/150`}
                alt={employee.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm bg-slate-100"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 truncate">{employee.name}</h3>
                    <p className="text-sm text-slate-500">{employee.role}</p>
                  </div>
                  {!isWinner && (
                     <button
                     onClick={() => onRemove(employee.id)}
                     className="text-slate-400 hover:text-red-500 transition-colors p-1"
                     aria-label="Eliminar"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{employee.achievements}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};