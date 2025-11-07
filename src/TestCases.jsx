import React, { useState } from 'react';
import { CheckCircle, XCircle, FileText, Download, ClipboardCheck } from 'lucide-react';

export default function TestCasesDocument() {
  const [testResults, setTestResults] = useState({});
  const [notes, setNotes] = useState({});

  const testCases = {
    funcionalidad: {
      name: '1. PRUEBAS FUNCIONALES',
      description: 'Verificación de funciones principales',
      tests: [
        {
          id: 'f1',
          code: 'PF-001',
          description: 'Crear nueva tarea con todos los campos válidos',
          steps: '1. Clic en "Nueva Tarea"\n2. Llenar: Título, Materia, Fecha, Prioridad\n3. Clic en "Guardar"',
          expected: 'Tarea creada y visible en la lista',
          category: 'Funcionalidad'
        },
        {
          id: 'f2',
          code: 'PF-002',
          description: 'Validar campos obligatorios vacíos',
          steps: '1. Clic en "Nueva Tarea"\n2. Dejar campos vacíos\n3. Clic en "Guardar"',
          expected: 'Mostrar alertas de campos requeridos',
          category: 'Funcionalidad'
        },
        {
          id: 'f3',
          code: 'PF-003',
          description: 'Marcar tarea como completada',
          steps: '1. Crear una tarea\n2. Clic en el checkbox de la tarea',
          expected: 'Tarea se marca con check verde y texto tachado',
          category: 'Funcionalidad'
        },
        {
          id: 'f4',
          code: 'PF-004',
          description: 'Eliminar tarea existente',
          steps: '1. Crear una tarea\n2. Clic en el icono de basura\n3. Confirmar eliminación',
          expected: 'Tarea desaparece de la lista',
          category: 'Funcionalidad'
        },
        {
          id: 'f5',
          code: 'PF-005',
          description: 'Filtrar tareas por estado (Pendientes)',
          steps: '1. Crear 2 tareas, completar 1\n2. Clic en "Pendientes"',
          expected: 'Mostrar solo la tarea no completada',
          category: 'Funcionalidad'
        },
        {
          id: 'f6',
          code: 'PF-006',
          description: 'Filtrar tareas por prioridad alta',
          steps: '1. Crear tareas con diferentes prioridades\n2. Clic en "Prioridad Alta"',
          expected: 'Mostrar solo tareas con prioridad alta',
          category: 'Funcionalidad'
        }
      ]
    },
    usabilidad: {
      name: '2. PRUEBAS DE USABILIDAD',
      description: 'Facilidad de uso y experiencia del usuario',
      tests: [
        {
          id: 'u1',
          code: 'PU-001',
          description: 'Intuitividad de la interfaz',
          steps: '1. Mostrar la app a un usuario nuevo\n2. Pedirle crear una tarea sin ayuda',
          expected: 'Usuario completa la tarea en menos de 2 minutos',
          category: 'Usabilidad'
        },
        {
          id: 'u2',
          code: 'PU-002',
          description: 'Claridad de los botones',
          steps: '1. Observar todos los botones\n2. Verificar íconos y textos',
          expected: 'Todos los botones tienen íconos descriptivos y texto claro',
          category: 'Usabilidad'
        },
        {
          id: 'u3',
          code: 'PU-003',
          description: 'Mensajes de error comprensibles',
          steps: '1. Intentar guardar tarea sin título\n2. Leer el mensaje de alerta',
          expected: 'Mensaje indica claramente el error y cómo corregirlo',
          category: 'Usabilidad'
        },
        {
          id: 'u4',
          code: 'PU-004',
          description: 'Diseño responsive en móvil',
          steps: '1. Abrir en Chrome\n2. F12 > Toggle device toolbar\n3. Seleccionar iPhone/Android',
          expected: 'Interfaz se adapta correctamente al tamaño móvil',
          category: 'Usabilidad'
        }
      ]
    },
    confiabilidad: {
      name: '3. PRUEBAS DE CONFIABILIDAD',
      description: 'Estabilidad y persistencia de datos',
      tests: [
        {
          id: 'c1',
          code: 'PC-001',
          description: 'Persistencia de datos al recargar',
          steps: '1. Crear 3 tareas\n2. Recargar página (F5)\n3. Verificar tareas',
          expected: 'Todas las tareas permanecen después de recargar',
          category: 'Confiabilidad'
        },
        {
          id: 'c2',
          code: 'PC-002',
          description: 'Persistencia después de cerrar navegador',
          steps: '1. Crear tareas\n2. Cerrar navegador completamente\n3. Abrir de nuevo',
          expected: 'Datos permanecen guardados',
          category: 'Confiabilidad'
        },
        {
          id: 'c3',
          code: 'PC-003',
          description: 'Manejo de errores sin colapsar',
          steps: '1. Abrir consola (F12)\n2. Realizar varias operaciones\n3. Verificar errores',
          expected: 'No hay errores críticos que detengan la aplicación',
          category: 'Confiabilidad'
        },
        {
          id: 'c4',
          code: 'PC-004',
          description: 'Integridad de datos en operaciones múltiples',
          steps: '1. Crear 5 tareas rápidamente\n2. Completar 2, eliminar 1\n3. Verificar contadores',
          expected: 'Estadísticas correctas (Total: 4, Completadas: 2, Pendientes: 2)',
          category: 'Confiabilidad'
        }
      ]
    },
    rendimiento: {
      name: '4. PRUEBAS DE RENDIMIENTO',
      description: 'Velocidad y eficiencia',
      tests: [
        {
          id: 'r1',
          code: 'PR-001',
          description: 'Tiempo de respuesta al crear tarea',
          steps: '1. Crear nueva tarea\n2. Medir tiempo hasta que aparece en lista',
          expected: 'Tarea aparece instantáneamente (<1 segundo)',
          category: 'Rendimiento'
        },
        {
          id: 'r2',
          code: 'PR-002',
          description: 'Rendimiento con muchas tareas',
          steps: '1. Crear 20+ tareas\n2. Filtrar, completar, eliminar',
          expected: 'Operaciones siguen siendo rápidas sin lag',
          category: 'Rendimiento'
        },
        {
          id: 'r3',
          code: 'PR-003',
          description: 'Tiempo de carga inicial',
          steps: '1. Recargar página (F5)\n2. Medir tiempo hasta ver interfaz completa',
          expected: 'Página carga en menos de 2 segundos',
          category: 'Rendimiento'
        }
      ]
    },
    mantenibilidad: {
      name: '5. PRUEBAS DE MANTENIBILIDAD',
      description: 'Calidad y estructura del código',
      tests: [
        {
          id: 'm1',
          code: 'PM-001',
          description: 'Organización del código',
          steps: '1. Revisar archivos en src/\n2. Verificar separación de componentes',
          expected: 'Código dividido en componentes lógicos (App, TaskManager, Evaluator)',
          category: 'Mantenibilidad'
        },
        {
          id: 'm2',
          code: 'PM-002',
          description: 'Nomenclatura de funciones y variables',
          steps: '1. Abrir archivos .jsx\n2. Revisar nombres de funciones',
          expected: 'Nombres descriptivos en camelCase (addTask, deleteTask, etc.)',
          category: 'Mantenibilidad'
        },
        {
          id: 'm3',
          code: 'PM-003',
          description: 'Reutilización de código',
          steps: '1. Revisar funciones comunes\n2. Verificar no hay código duplicado',
          expected: 'Funciones reutilizables y sin duplicación excesiva',
          category: 'Mantenibilidad'
        }
      ]
    },
    portabilidad: {
      name: '6. PRUEBAS DE PORTABILIDAD',
      description: 'Compatibilidad multiplataforma',
      tests: [
        {
          id: 'p1',
          code: 'PP-001',
          description: 'Compatibilidad con Chrome',
          steps: '1. Abrir en Google Chrome\n2. Probar todas las funciones',
          expected: 'Todo funciona correctamente',
          category: 'Portabilidad'
        },
        {
          id: 'p2',
          code: 'PP-002',
          description: 'Compatibilidad con Firefox',
          steps: '1. Abrir en Mozilla Firefox\n2. Probar todas las funciones',
          expected: 'Todo funciona correctamente',
          category: 'Portabilidad'
        },
        {
          id: 'p3',
          code: 'PP-003',
          description: 'Compatibilidad con Edge',
          steps: '1. Abrir en Microsoft Edge\n2. Probar todas las funciones',
          expected: 'Todo funciona correctamente',
          category: 'Portabilidad'
        },
        {
          id: 'p4',
          code: 'PP-004',
          description: 'Sin dependencias complejas',
          steps: '1. Revisar package.json\n2. Verificar instalación con npm install',
          expected: 'Solo dependencias estándar (React, Vite, Tailwind)',
          category: 'Portabilidad'
        }
      ]
    }
  };

  const handleTestResult = (categoryKey, testId, result) => {
    setTestResults(prev => ({
      ...prev,
      [`${categoryKey}-${testId}`]: result
    }));
  };

  const handleNote = (categoryKey, testId, note) => {
    setNotes(prev => ({
      ...prev,
      [`${categoryKey}-${testId}`]: note
    }));
  };

  const calculateStats = () => {
    let total = 0;
    let passed = 0;
    let failed = 0;
    let pending = 0;

    Object.keys(testCases).forEach(categoryKey => {
      testCases[categoryKey].tests.forEach(test => {
        total++;
        const result = testResults[`${categoryKey}-${test.id}`];
        if (result === 'pass') passed++;
        else if (result === 'fail') failed++;
        else pending++;
      });
    });

    const percentage = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;
    return { total, passed, failed, pending, percentage };
  };

  const exportResults = () => {
    const stats = calculateStats();
    let report = '═══════════════════════════════════════════════════════════\n';
    report += '   REPORTE DE CASOS DE PRUEBA - SISTEMA DE GESTIÓN DE TAREAS\n';
    report += '═══════════════════════════════════════════════════════════\n\n';
    report += `Fecha de Ejecución: ${new Date().toLocaleDateString('es-ES')}\n`;
    report += `Evaluador: [Tu Nombre]\n`;
    report += `Aplicación: Sistema de Gestión de Tareas Estudiantiles v1.0\n\n`;
    report += '--- RESUMEN EJECUTIVO ---\n';
    report += `Total de Pruebas: ${stats.total}\n`;
    report += `Pruebas Exitosas: ${stats.passed} (✓)\n`;
    report += `Pruebas Fallidas: ${stats.failed} (✗)\n`;
    report += `Pruebas Pendientes: ${stats.pending} (○)\n`;
    report += `Porcentaje de Éxito: ${stats.percentage}%\n\n`;
    report += '═══════════════════════════════════════════════════════════\n\n';

    Object.keys(testCases).forEach(categoryKey => {
      const category = testCases[categoryKey];
      report += `${category.name}\n`;
      report += `${category.description}\n`;
      report += '-----------------------------------------------------------\n\n';

      category.tests.forEach(test => {
        const key = `${categoryKey}-${test.id}`;
        const result = testResults[key];
        const note = notes[key];
        const status = result === 'pass' ? '✓ PASS' : result === 'fail' ? '✗ FAIL' : '○ PENDIENTE';

        report += `[${test.code}] ${status}\n`;
        report += `Descripción: ${test.description}\n`;
        report += `Pasos:\n${test.steps}\n`;
        report += `Resultado Esperado: ${test.expected}\n`;
        if (note) report += `Observaciones: ${note}\n`;
        report += '\n';
      });
      report += '\n';
    });

    report += '═══════════════════════════════════════════════════════════\n';
    report += '   FIN DEL REPORTE\n';
    report += '═══════════════════════════════════════════════════════════\n';

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `casos-prueba-${Date.now()}.txt`;
    a.click();
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="w-10 h-10 text-green-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Casos de Prueba
                </h1>
                <p className="text-gray-600">Sistema de Gestión de Tareas Estudiantiles</p>
              </div>
            </div>
            <button
              onClick={exportResults}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2 transition shadow-lg"
            >
              <Download className="w-5 h-5" />
              Exportar Reporte
            </button>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Total Pruebas</div>
            <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Exitosas</div>
            <div className="text-3xl font-bold text-green-600">{stats.passed}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Fallidas</div>
            <div className="text-3xl font-bold text-red-600">{stats.failed}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Pendientes</div>
            <div className="text-3xl font-bold text-gray-600">{stats.pending}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">% Éxito</div>
            <div className="text-3xl font-bold text-blue-600">{stats.percentage}%</div>
          </div>
        </div>

        {/* Casos de Prueba */}
        {Object.keys(testCases).map(categoryKey => {
          const category = testCases[categoryKey];
          return (
            <div key={categoryKey} className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{category.name}</h2>
              <p className="text-gray-600 mb-4">{category.description}</p>

              <div className="space-y-4">
                {category.tests.map(test => {
                  const key = `${categoryKey}-${test.id}`;
                  const result = testResults[key];

                  return (
                    <div key={test.id} className="border rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">
                              {test.code}
                            </span>
                            <h3 className="font-semibold text-gray-800">{test.description}</h3>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleTestResult(categoryKey, test.id, 'pass')}
                            className={`p-2 rounded-lg transition ${
                              result === 'pass'
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-200 text-gray-600 hover:bg-green-100'
                            }`}
                            title="Aprobado"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleTestResult(categoryKey, test.id, 'fail')}
                            className={`p-2 rounded-lg transition ${
                              result === 'fail'
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-200 text-gray-600 hover:bg-red-100'
                            }`}
                            title="Fallido"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong className="text-gray-700">Pasos:</strong>
                          <pre className="bg-gray-50 p-2 rounded mt-1 text-xs whitespace-pre-wrap">
                            {test.steps}
                          </pre>
                        </div>
                        <div>
                          <strong className="text-gray-700">Resultado Esperado:</strong>
                          <p className="bg-blue-50 p-2 rounded mt-1 text-xs">
                            {test.expected}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Observaciones:
                        </label>
                        <input
                          type="text"
                          value={notes[key] || ''}
                          onChange={(e) => handleNote(categoryKey, test.id, e.target.value)}
                          placeholder="Añadir notas sobre la prueba..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Resumen Final */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-2xl font-bold mb-4">📊 Resumen de Pruebas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-3xl font-bold">{stats.total}</div>
              <div className="text-sm opacity-90">Casos Totales</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.passed}</div>
              <div className="text-sm opacity-90">Exitosas ✓</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.failed}</div>
              <div className="text-sm opacity-90">Fallidas ✗</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.percentage}%</div>
              <div className="text-sm opacity-90">Tasa de Éxito</div>
            </div>
          </div>
        </div>

        <footer className="mt-6 text-center text-gray-600 text-sm">
          <p>Documento de Casos de Prueba - Proyecto Calidad de Software</p>
        </footer>
      </div>
    </div>
  );
}