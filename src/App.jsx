import { useState } from 'react';
import StudentTaskManager from './StudentTaskManager';
import QualityEvaluation from './QualityEvaluation';
import TestCases from './TestCases';
import { BookOpen, Award, ClipboardCheck } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('tasks');

  return (
    <div className="min-h-screen">
      {/* Barra de Navegación Superior */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Título */}
            <div className="flex items-center gap-2 text-white">
              <BookOpen className="w-8 h-8" />
              <span className="text-xl font-bold hidden sm:block">
                Proyecto Calidad de Software
              </span>
            </div>

            {/* Botones de Navegación - AQUÍ ESTÁ EL CAMBIO */}
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentView('tasks')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentView === 'tasks'
                    ? 'bg-white text-indigo-600 shadow-lg'
                    : 'bg-indigo-700 text-white hover:bg-indigo-800'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span className="hidden sm:inline">Gestión de Tareas</span>
                <span className="sm:hidden">Tareas</span>
              </button>
              
              <button
                onClick={() => setCurrentView('evaluation')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentView === 'evaluation'
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-purple-700 text-white hover:bg-purple-800'
                }`}
              >
                <Award className="w-5 h-5" />
                <span className="hidden sm:inline">Evaluación</span>
                <span className="sm:hidden">Eval.</span>
              </button>

              {/* ⭐ ESTE ES EL BOTÓN QUE FALTA ⭐ */}
              <button
                onClick={() => setCurrentView('tests')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentView === 'tests'
                    ? 'bg-white text-green-600 shadow-lg'
                    : 'bg-green-700 text-white hover:bg-green-800'
                }`}
              >
                <ClipboardCheck className="w-5 h-5" />
                <span className="hidden sm:inline">Pruebas</span>
                <span className="sm:hidden">Test</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido Principal - AQUÍ TAMBIÉN HAY CAMBIO */}
      <main>
        {currentView === 'tasks' ? (
          <StudentTaskManager />
        ) : currentView === 'evaluation' ? (
          <QualityEvaluation />
        ) : (
          <TestCases />
        )}
      </main>
    </div>
  );
}

export default App;