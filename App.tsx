import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeList } from './components/EmployeeList';
import { ResultsView } from './components/ResultsView';
import { HistoryView } from './components/HistoryView';
import { NominationView } from './components/NominationView';
import { CriteriaManager } from './components/CriteriaManager';
import { evaluateEmployees } from './services/geminiService';
import { Employee, WinnerSelection, AppState, PastWinner, Nomination, EvaluationCriteria } from './types';
import { BrainCircuit, Loader2, AlertCircle, Users, Clock, Settings, CheckCircle } from 'lucide-react';

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    role: 'Gerente de Ventas',
    achievements: 'Superó la cuota trimestral en un 150%. Lideró la expansión al mercado norte.',
    avatarId: 101
  },
  {
    id: '2',
    name: 'Sofia Rodriguez',
    role: 'Product Designer',
    achievements: 'Rediseñó la experiencia de usuario del dashboard principal, reduciendo los tickets de soporte en un 40%.',
    avatarId: 202
  },
  {
    id: '3',
    name: 'Miguel Ángel Torres',
    role: 'Ingeniero DevOps',
    achievements: 'Automatizó el pipeline de despliegue, reduciendo el tiempo de release de 2 horas a 15 minutos. Salvó al equipo de una caída crítica.',
    avatarId: 303
  },
  {
    id: '4',
    name: 'Capitán Heredia',
    role: 'Subjefe',
    achievements: 'Profesionalismo destacado durante el periodo, decisiones acertadas e impulsa iniciativas para mejorar el centro.',
    avatarId: 404
  }
];

const INITIAL_CRITERIA: EvaluationCriteria[] = [
  { id: 'c1', name: 'Alto Rendimiento', description: 'Resultados excepcionales que superan las expectativas del rol.' },
  { id: 'c2', name: 'Compañerismo', description: 'Actitud colaborativa, ayuda proactiva a otros miembros del equipo.' },
  { id: 'c3', name: 'Innovación', description: 'Propuestas creativas para mejorar procesos o resolver problemas.' },
];

const INITIAL_HISTORY: PastWinner[] = [
  { id: 'h1', name: 'Elena Vega', role: 'Marketing Lead', title: 'Visionaria de Marca', date: 'Febrero 2024', avatarId: 45 },
  { id: 'h2', name: 'Roberto Diaz', role: 'Customer Success', title: 'Héroe del Cliente', date: 'Enero 2024', avatarId: 12 },
  { id: 'h3', name: 'CC Heredia', role: 'Subjefe', title: 'Liderazgo Estratégico', date: 'Octubre 2023', avatarId: 404 },
];

type Tab = 'evaluation' | 'nominations' | 'history' | 'settings';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<Tab>('evaluation');

  // Data States
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [criteria, setCriteria] = useState<EvaluationCriteria[]>(INITIAL_CRITERIA);
  const [history, setHistory] = useState<PastWinner[]>(INITIAL_HISTORY);
  const [nominations, setNominations] = useState<Nomination[]>([]);
  
  // App Logic States
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selection, setSelection] = useState<WinnerSelection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const handleAddEmployee = useCallback((newEmp: Omit<Employee, 'id' | 'avatarId'>) => {
    const employee: Employee = {
      ...newEmp,
      id: crypto.randomUUID(),
      avatarId: Math.floor(Math.random() * 1000)
    };
    setEmployees(prev => [...prev, employee]);
  }, []);

  const handleRemoveEmployee = useCallback((id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  }, []);

  // --- Analysis Logic ---
  const handleAnalyze = async () => {
    if (employees.length < 2) {
      setError("Se necesitan al menos 2 empleados para realizar una comparación justa.");
      return;
    }

    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const result = await evaluateEmployees(employees);
      setSelection(result);
      setAppState(AppState.RESULTS);
    } catch (err) {
      setError("Ocurrió un error al conectar con la IA. Por favor, verifica tu conexión o intenta de nuevo.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelection(null);
    setError(null);
    setJustSaved(false);
  };

  const handleSaveWinner = () => {
    if (!selection) return;
    const winner = employees.find(e => e.id === selection.winnerId);
    if (!winner) return;

    const now = new Date();
    const monthName = now.toLocaleString('es-ES', { month: 'long' });
    const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const newWinner: PastWinner = {
      id: crypto.randomUUID(),
      name: winner.name,
      role: winner.role,
      title: selection.title,
      date: `${capitalizedMonth} ${now.getFullYear()}`,
      avatarId: winner.avatarId
    };

    setHistory(prev => [newWinner, ...prev]);
    setJustSaved(true);
    
    // Optional: Redirect to history after short delay
    setTimeout(() => {
      setActiveTab('history');
      handleReset();
    }, 1500);
  };

  // --- Criteria Logic ---
  const handleAddCriteria = (c: EvaluationCriteria) => setCriteria(prev => [...prev, c]);
  const handleRemoveCriteria = (id: string) => setCriteria(prev => prev.filter(c => c.id !== id));

  // --- Nomination Logic ---
  const handleNominate = (nom: Nomination) => setNominations(prev => [...prev, nom]);
  
  const handleApproveNomination = (nom: Nomination) => {
    // Convert nomination to employee candidate
    handleAddEmployee({
      name: nom.candidateName,
      role: nom.candidateRole || 'Sin cargo',
      achievements: `[Nominado por ${criteria.find(c => c.id === nom.criteriaId)?.name || 'Mérito'}]: ${nom.justification}`
    });
    
    // Remove from nomination list
    setNominations(prev => prev.filter(n => n.id !== nom.id));
    
    // Feedback could be added here, but switching tab shows the result
    setActiveTab('evaluation');
  };

  const handleRejectNomination = (id: string) => {
    setNominations(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      {/* Sub-Header Navigation */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('evaluation')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'evaluation'
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Users className="w-4 h-4" />
              Evaluación Actual
            </button>
            <button
              onClick={() => setActiveTab('nominations')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'nominations'
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="relative">
                <CheckCircle className="w-4 h-4" />
                {nominations.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                    {nominations.length}
                  </span>
                )}
              </div>
              Nominaciones
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'history'
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              Historial
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'settings'
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Settings className="w-4 h-4" />
              Criterios
            </button>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
             <AlertCircle className="text-red-500 w-5 h-5 mt-0.5" />
             <div>
               <h3 className="text-red-800 font-medium">Error</h3>
               <p className="text-red-700 text-sm">{error}</p>
             </div>
          </div>
        )}

        {/* --- TAB: EVALUATION --- */}
        {activeTab === 'evaluation' && (
          <>
            {appState === AppState.IDLE && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in">
                {/* Left Column: Input */}
                <div className="lg:col-span-1 order-2 lg:order-1">
                  <div className="sticky top-24">
                    <EmployeeForm onAdd={handleAddEmployee} />
                  </div>
                </div>

                {/* Right Column: List & Action */}
                <div className="lg:col-span-2 order-1 lg:order-2 flex flex-col gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">Candidatos ({employees.length})</h2>
                        <p className="text-sm text-slate-500">Lista de elegibles para este mes</p>
                      </div>
                      <button
                        onClick={handleAnalyze}
                        disabled={employees.length < 2}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-lg transition-all transform hover:-translate-y-0.5 ${
                          employees.length < 2 
                            ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                            : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:shadow-brand-500/30'
                        }`}
                      >
                        <BrainCircuit className="w-5 h-5" />
                        Analizar con IA
                      </button>
                    </div>
                    
                    <EmployeeList employees={employees} onRemove={handleRemoveEmployee} />
                  </div>
                </div>
              </div>
            )}

            {appState === AppState.ANALYZING && (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-brand-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
                  <Loader2 className="w-16 h-16 text-brand-600 animate-spin relative z-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Analizando Méritos...</h2>
                <p className="text-slate-500 max-w-md animate-pulse">
                  Gemini está revisando los logros, calculando métricas de impacto y evaluando el trabajo en equipo.
                </p>
              </div>
            )}

            {appState === AppState.RESULTS && selection && (
              <>
                <ResultsView 
                  selection={selection} 
                  employees={employees} 
                  onReset={handleReset} 
                />
                <div className="flex justify-center mt-6">
                  {justSaved ? (
                    <div className="flex items-center gap-2 px-6 py-2 bg-green-100 text-green-700 rounded-full font-medium animate-in zoom-in">
                      <CheckCircle className="w-4 h-4" />
                      Guardado en Historial
                    </div>
                  ) : (
                    <button 
                      onClick={handleSaveWinner}
                      className="flex items-center gap-2 text-slate-500 hover:text-brand-600 transition-colors text-sm font-medium px-4 py-2 hover:bg-slate-100 rounded-lg"
                    >
                      <Clock className="w-4 h-4" />
                      Guardar ganador en Historial
                    </button>
                  )}
                </div>
              </>
            )}

            {appState === AppState.ERROR && (
                <div className="flex flex-col items-center justify-center h-[50vh]">
                    <button 
                      onClick={handleReset}
                      className="mt-4 px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition-colors"
                    >
                      Volver a intentar
                    </button>
                </div>
            )}
          </>
        )}

        {/* --- TAB: NOMINATIONS --- */}
        {activeTab === 'nominations' && (
          <div className="animate-in fade-in slide-in-from-left-4">
             <NominationView 
                criteria={criteria}
                nominations={nominations}
                onNominate={handleNominate}
                onApprove={handleApproveNomination}
                onReject={handleRejectNomination}
             />
          </div>
        )}

        {/* --- TAB: HISTORY --- */}
        {activeTab === 'history' && (
          <div className="animate-in fade-in slide-in-from-right-4">
             <div className="mb-6">
               <h2 className="text-2xl font-bold text-slate-900">Salón de la Fama</h2>
               <p className="text-slate-500">Nuestros empleados destacados a lo largo del tiempo</p>
             </div>
             <HistoryView history={history} />
          </div>
        )}

        {/* --- TAB: SETTINGS (CRITERIA) --- */}
        {activeTab === 'settings' && (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-6">
               <h2 className="text-2xl font-bold text-slate-900">Configuración de Criterios</h2>
               <p className="text-slate-500">Gestiona los valores y competencias para las nominaciones</p>
             </div>
             <CriteriaManager 
                criteria={criteria}
                onAdd={handleAddCriteria}
                onRemove={handleRemoveCriteria}
             />
          </div>
        )}

      </main>
    </div>
  );
}