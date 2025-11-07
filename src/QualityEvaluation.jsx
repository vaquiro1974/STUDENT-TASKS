import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Award, BarChart3, FileText, Download } from 'lucide-react';

export default function QualityEvaluationSystem() {
  const [evaluations, setEvaluations] = useState({});
  const [finalScore, setFinalScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Criterios de evaluación según ISO/IEC 25010
  const criteria = {
    funcionalidad: {
      name: 'Funcionalidad',
      weight: 0.25,
      description: 'Cumplimiento de funciones requeridas',
      items: [
        { id: 'f1', text: '¿La aplicación permite crear tareas correctamente?', points: 1 },
        { id: 'f2', text: '¿Se pueden editar y eliminar tareas sin errores?', points: 1 },
        { id: 'f3', text: '¿Los filtros funcionan correctamente?', points: 0.5 },
        { id: 'f4', text: '¿Las validaciones previenen datos incorrectos?', points: 1 },
        { id: 'f5', text: '¿Las estadísticas se actualizan en tiempo real?', points: 0.5 }
      ]
    },
    usabilidad: {
      name: 'Usabilidad',
      weight: 0.20,
      description: 'Facilidad de uso y aprendizaje',
      items: [
        { id: 'u1', text: '¿La interfaz es intuitiva y fácil de entender?', points: 1 },
        { id: 'u2', text: '¿Los botones y acciones son claros?', points: 0.75 },
        { id: 'u3', text: '¿Los mensajes de error son comprensibles?', points: 0.75 },
        { id: 'u4', text: '¿El diseño es atractivo y profesional?', points: 0.5 }
      ]
    },
    confiabilidad: {
      name: 'Confiabilidad',
      weight: 0.20,
      description: 'Estabilidad y tolerancia a fallos',
      items: [
        { id: 'c1', text: '¿Los datos se guardan correctamente?', points: 1.5 },
        { id: 'c2', text: '¿Los datos persisten al recargar la página?', points: 1 },
        { id: 'c3', text: '¿La aplicación maneja errores sin colapsar?', points: 0.5 }
      ]
    },
    rendimiento: {
      name: 'Rendimiento',
      weight: 0.15,
      description: 'Velocidad y eficiencia',
      items: [
        { id: 'r1', text: '¿La aplicación responde rápidamente (<1 seg)?', points: 1 },
        { id: 'r2', text: '¿Las operaciones CRUD son instantáneas?', points: 1 },
        { id: 'r3', text: '¿Funciona bien con múltiples tareas (>20)?', points: 1 }
      ]
    },
    mantenibilidad: {
      name: 'Mantenibilidad',
      weight: 0.10,
      description: 'Calidad y estructura del código',
      items: [
        { id: 'm1', text: '¿El código está bien organizado y comentado?', points: 1 },
        { id: 'm2', text: '¿Las funciones son reutilizables?', points: 0.75 },
        { id: 'm3', text: '¿Sigue convenciones de nomenclatura?', points: 0.75 },
        { id: 'm4', text: '¿Es fácil agregar nuevas funcionalidades?', points: 0.5 }
      ]
    },
    portabilidad: {
      name: 'Portabilidad',
      weight: 0.10,
      description: 'Adaptabilidad a diferentes entornos',
      items: [
        { id: 'p1', text: '¿Funciona en Chrome, Firefox, Edge?', points: 1 },
        { id: 'p2', text: '¿Es responsive (móvil, tablet, desktop)?', points: 1 },
        { id: 'p3', text: '¿No requiere instalaciones adicionales?', points: 1 }
      ]
    }
  };

  const handleEvaluation = (categoryKey, itemId, value) => {
    setEvaluations(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        [itemId]: value
      }
    }));
  };

  const calculateCategoryScore = (categoryKey) => {
    const category = criteria[categoryKey];
    const evals = evaluations[categoryKey] || {};
    
    let obtained = 0;
    let total = 0;
    
    category.items.forEach(item => {
      total += item.points;
      if (evals[item.id] === true) {
        obtained += item.points;
      }
    });
    
    return { obtained, total, percentage: total > 0 ? (obtained / total) * 100 : 0 };
  };

  const calculateFinalScore = () => {
    let totalWeightedScore = 0;
    
    Object.keys(criteria).forEach(categoryKey => {
      const { percentage } = calculateCategoryScore(categoryKey);
      const weight = criteria[categoryKey].weight;
      totalWeightedScore += (percentage / 100) * weight * 5;
    });
    
    return totalWeightedScore;
  };

  useEffect(() => {
    const score = calculateFinalScore();
    setFinalScore(score);
  }, [evaluations]);

  const getScoreColor = (score) => {
    if (score >= 4.5) return 'text-green-600';
    if (score >= 3.5) return 'text-blue-600';
    if (score >= 2.5) return 'text-yellow-600';
    if (score >= 1.5) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score) => {
    if (score >= 4.5) return 'Excelente';
    if (score >= 3.5) return 'Bueno';
    if (score >= 2.5) return 'Aceptable';
    if (score >= 1.5) return 'Necesita Mejoras';
    return 'Deficiente';
  };

  const exportResults = () => {
    let report = '=== REPORTE DE EVALUACIÓN DE CALIDAD DE SOFTWARE ===\n\n';
    report += 'Aplicación: Sistema de Gestión de Tareas Estudiantiles\n';
    report += `Fecha: ${new Date().toLocaleDateString('es-ES')}\n`;
    report += `Calificación Final: ${finalScore.toFixed(2)}/5.0 - ${getScoreLabel(finalScore)}\n\n`;
    report += '--- DETALLE POR CATEGORÍA ---\n\n';
    
    Object.keys(criteria).forEach(categoryKey => {
      const category = criteria[categoryKey];
      const { obtained, total, percentage } = calculateCategoryScore(categoryKey);
      const categoryScore = (percentage / 100) * 5;
      
      report += `${category.name} (Peso: ${(category.weight * 100).toFixed(0)}%)\n`;
      report += `Puntuación: ${categoryScore.toFixed(2)}/5.0 (${percentage.toFixed(1)}%)\n`;
      report += `Criterios aprobados: ${obtained.toFixed(1)}/${total.toFixed(1)} puntos\n\n`;
      
      category.items.forEach(item => {
        const status = evaluations[categoryKey]?.[item.id] ? '✓' : '✗';
        report += `  ${status} ${item.text}\n`;
      });
      report += '\n';
    });
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evaluacion-calidad-${Date.now()}.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-10 h-10 text-purple-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Sistema de Evaluación de Calidad
                </h1>
                <p className="text-gray-600">Basado en ISO/IEC 25010 - Escala 0 a 5</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Calificación Actual</div>
              <div className={`text-4xl font-bold ${getScoreColor(finalScore)}`}>
                {finalScore.toFixed(2)}/5.0
              </div>
              <div className="text-sm font-medium text-gray-700">
                {getScoreLabel(finalScore)}
              </div>
            </div>
          </div>
        </div>

        {/* Categorías de Evaluación */}
        {Object.keys(criteria).map(categoryKey => {
          const category = criteria[categoryKey];
          const { obtained, total, percentage } = calculateCategoryScore(categoryKey);
          const categoryScore = (percentage / 100) * 5;

          return (
            <div key={categoryKey} className="bg-white rounded-lg shadow-lg p-6 mb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    {category.name}
                    <span className="text-sm font-normal text-gray-500">
                      (Peso: {(category.weight * 100).toFixed(0)}%)
                    </span>
                  </h2>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getScoreColor(categoryScore)}`}>
                    {categoryScore.toFixed(2)}/5.0
                  </div>
                  <div className="text-sm text-gray-600">
                    {obtained.toFixed(1)}/{total.toFixed(1)} pts
                  </div>
                </div>
              </div>

              {/* Barra de progreso */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {/* Items de evaluación */}
              <div className="space-y-3">
                {category.items.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <button
                        onClick={() => handleEvaluation(categoryKey, item.id, !evaluations[categoryKey]?.[item.id])}
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center transition ${
                          evaluations[categoryKey]?.[item.id]
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 hover:border-purple-500'
                        }`}
                      >
                        {evaluations[categoryKey]?.[item.id] && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </button>
                      <span className="text-gray-700">{item.text}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full">
                      {item.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Resultados Finales */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg p-6 text-white mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-90" />
              <div className="text-3xl font-bold">{finalScore.toFixed(2)}/5.0</div>
              <div className="text-sm opacity-90">Calificación Final</div>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-2 opacity-90" />
              <div className="text-3xl font-bold">{getScoreLabel(finalScore)}</div>
              <div className="text-sm opacity-90">Nivel de Calidad</div>
            </div>
            <div className="text-center">
              <FileText className="w-12 h-12 mx-auto mb-2 opacity-90" />
              <div className="text-3xl font-bold">
                {Object.keys(evaluations).reduce((acc, key) => 
                  acc + Object.values(evaluations[key] || {}).filter(v => v).length, 0
                )}
              </div>
              <div className="text-sm opacity-90">Criterios Aprobados</div>
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setShowResults(!showResults)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition shadow-lg"
          >
            <BarChart3 className="w-5 h-5" />
            {showResults ? 'Ocultar' : 'Ver'} Resumen Detallado
          </button>
          <button
            onClick={exportResults}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2 transition shadow-lg"
          >
            <Download className="w-5 h-5" />
            Exportar Reporte
          </button>
        </div>

        {/* Resumen Detallado */}
        {showResults && (
          <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">📊 Resumen Detallado</h3>
            <div className="space-y-4">
              {Object.keys(criteria).map(categoryKey => {
                const category = criteria[categoryKey];
                const { obtained, total, percentage } = calculateCategoryScore(categoryKey);
                const categoryScore = (percentage / 100) * 5;

                return (
                  <div key={categoryKey} className="border-l-4 border-purple-500 pl-4 py-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-800">{category.name}</span>
                        <span className="text-sm text-gray-600 ml-2">
                          (Peso: {(category.weight * 100).toFixed(0)}%)
                        </span>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold ${getScoreColor(categoryScore)}`}>
                          {categoryScore.toFixed(2)}/5.0
                        </div>
                        <div className="text-xs text-gray-600">
                          {percentage.toFixed(1)}% completado
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interpretación */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-bold text-blue-900 mb-2">💡 Interpretación de Resultados</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <p><strong>5.0 - 4.5:</strong> Excelente - Cumple todos los estándares de calidad</p>
                <p><strong>4.4 - 3.5:</strong> Bueno - Cumple la mayoría de requisitos</p>
                <p><strong>3.4 - 2.5:</strong> Aceptable - Funcional con áreas de mejora</p>
                <p><strong>2.4 - 1.5:</strong> Necesita Mejoras - Requiere correcciones</p>
                <p><strong>1.4 - 0.0:</strong> Deficiente - No cumple estándares mínimos</p>
              </div>
            </div>
          </div>
        )}

        <footer className="mt-6 text-center text-gray-600 text-sm">
          <p>Sistema de Evaluación basado en ISO/IEC 25010</p>
          <p>Proyecto Final - Calidad de Software</p>
        </footer>
      </div>
    </div>
  );
}