import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Check, Trash2, Calendar, AlertCircle } from 'lucide-react';

export default function StudentTaskManager() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', subject: '', dueDate: '', priority: 'media' });
  const [filter, setFilter] = useState('todas');
  const [showForm, setShowForm] = useState(false);

  // Cargar tareas del localStorage al iniciar
  useEffect(() => {
    const savedTasks = localStorage.getItem('studentTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Guardar tareas en localStorage cuando cambien
  useEffect(() => {
    if (tasks.length > 0 || localStorage.getItem('studentTasks')) {
      localStorage.setItem('studentTasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const validateTask = (task) => {
    if (!task.title || task.title.trim().length < 3) {
      alert('El título debe tener al menos 3 caracteres');
      return false;
    }
    if (!task.subject || task.subject.trim().length < 2) {
      alert('La materia debe tener al menos 2 caracteres');
      return false;
    }
    if (!task.dueDate) {
      alert('Debe seleccionar una fecha de entrega');
      return false;
    }
    return true;
  };

  const addTask = () => {
    if (!validateTask(newTask)) return;

    const task = {
      ...newTask,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks([...tasks, task]);
    setNewTask({ title: '', subject: '', dueDate: '', priority: 'media' });
    setShowForm(false);
  };

  const deleteTask = (id) => {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const getFilteredTasks = () => {
    switch(filter) {
      case 'pendientes':
        return tasks.filter(t => !t.completed);
      case 'completadas':
        return tasks.filter(t => t.completed);
      case 'alta':
        return tasks.filter(t => t.priority === 'alta');
      default:
        return tasks;
    }
  };

  const getStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const highPriority = tasks.filter(t => t.priority === 'alta' && !t.completed).length;
    
    return { total, completed, pending, highPriority };
  };

  const stats = getStats();
  const filteredTasks = getFilteredTasks();

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'alta': return 'text-red-600 bg-red-50';
      case 'media': return 'text-yellow-600 bg-yellow-50';
      case 'baja': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const isOverdue = (dueDate, completed) => {
    return new Date(dueDate) < new Date() && !completed;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Sistema de Gestión de Tareas</h1>
                <p className="text-gray-600">Organiza tus actividades académicas</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Nueva Tarea
            </button>
          </div>
        </header>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Total de Tareas</div>
            <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Completadas</div>
            <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Pendientes</div>
            <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Prioridad Alta</div>
            <div className="text-3xl font-bold text-red-600">{stats.highPriority}</div>
          </div>
        </div>

        {/* Formulario */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Nueva Tarea</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título de la Tarea *
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Ej: Entregar trabajo de matemáticas"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Materia *
                </label>
                <input
                  type="text"
                  value={newTask.subject}
                  onChange={(e) => setNewTask({...newTask, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Ej: Matemáticas"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Entrega *
                </label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prioridad
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={addTask}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Guardar
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setNewTask({ title: '', subject: '', dueDate: '', priority: 'media' });
                }}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Lista de Tareas */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => setFilter('todas')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'todas' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              Todas ({tasks.length})
            </button>
            <button
              onClick={() => setFilter('pendientes')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'pendientes' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              Pendientes ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('completadas')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'completadas' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              Completadas ({stats.completed})
            </button>
            <button
              onClick={() => setFilter('alta')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'alta' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              Prioridad Alta ({stats.highPriority})
            </button>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No hay tareas para mostrar</p>
              <p className="text-sm">Agrega una nueva tarea para comenzar</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map(task => (
                <div
                  key={task.id}
                  className={`border rounded-lg p-4 transition ${task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-indigo-200 hover:shadow-md'}`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleComplete(task.id)}
                      className={`mt-1 w-6 h-6 rounded border-2 flex items-center justify-center transition ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-indigo-500'}`}
                    >
                      {task.completed && <Check className="w-4 h-4 text-white" />}
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {task.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-sm text-gray-600 bg-blue-50 px-2 py-1 rounded">
                              {task.subject}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded font-medium ${getPriorityColor(task.priority)}`}>
                              {task.priority.toUpperCase()}
                            </span>
                            <span className="text-sm text-gray-500 flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(task.dueDate).toLocaleDateString('es-ES')}
                            </span>
                            {isOverdue(task.dueDate, task.completed) && (
                              <span className="text-xs text-red-600 flex items-center gap-1 bg-red-50 px-2 py-1 rounded">
                                <AlertCircle className="w-3 h-3" />
                                Vencida
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="mt-6 text-center text-gray-600 text-sm">
          <p>Sistema de Gestión de Tareas Estudiantiles v1.0</p>
          <p>Proyecto Final - Calidad de Software</p>
        </footer>
      </div>
    </div>
  );
}