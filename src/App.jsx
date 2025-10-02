import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import './App.css'; 

// La lista inicial de tareas que aparece cuando cargas la app.
const initialTodos = [
  { id: 1, text: '1kg de huevo', completed: false },
  { id: 2, text: '2L de leche entera', completed: true },
  { id: 3, text: '200mg de mantequilla', completed: false },
];

function App() {
  
  // Hook useState para gestionar la lista de tareas.
  // 'todos' tiene la lista actual; 'setTodos' es la ÚNICA manera de actualizarla.
  const [todos, setTodos] = useState(initialTodos);
  
  // Hook useState para gestionar el filtro activo (qué tareas mostrar).
  const [filter, setFilter] = useState('all'); // Puede ser 'all', 'active' o 'completed'.

  // --- 2. FUNCIONES DE MANEJO DE TAREAS (Cómo cambiar el estado 'todos') ---

  // Función para añadir una nueva tarea.
  const addTask = (text) => {
    const newTodo = {
      id: Date.now(),      // Genera un ID único (usando la hora actual).
      text: text,
      completed: false,    // Siempre inicia como no completada.
    };
    // Actualiza 'todos' creando un NUEVO array: incluye las viejas tareas (...todos)
    // más la 'newTodo'. React detecta el cambio y redibuja la interfaz.
    setTodos([...todos, newTodo]);
  };

  // Función para marcar/desmarcar una tarea como completada.
  const toggleComplete = (id) => {
    setTodos(
      // Usamos 'map' para recorrer la lista y generar un nuevo array.
      todos.map((todo) =>
        // Condición: Si encontramos la tarea por su ID...
        todo.id === id 
          // ...creamos una copia de esa tarea, invirtiendo el valor de 'completed'.
          ? { ...todo, completed: !todo.completed } 
          // ...Si no es la tarea buscada, la devolvemos sin cambios.
          : todo
      )
    );
  };

  // Función para eliminar una tarea.
  const deleteTask = (id) => {
    // Usamos 'filter' para crear un NUEVO array que excluye la tarea con ese ID.
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // --- 3. LÓGICA DE MOSTRADO (Preparando los datos para renderizar) ---
  
  // Calcula cuántas tareas tienen 'completed: false'.
  const activeCount = todos.filter(t => !t.completed).length;

  // Determina qué tareas se deben mostrar en la lista, basándose en el 'filter' actual.
  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;            // Si es 'all', mostramos todas.
    if (filter === 'active') return !todo.completed;  // Si es 'active', mostramos solo las pendientes.
    if (filter === 'completed') return todo.completed; // Si es 'completed', mostramos solo las terminadas.
    return true; 
  });

  // --- 4. RENDERIZADO (Lo que el usuario ve) ---

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4">
        <h1 className="text-center mb-4 text-primary">Lista de Compras de Super</h1>

        {/* Le pasamos la función para que el formulario pueda añadir tareas */}
        <TodoForm addTask={addTask} />

        {/* --- Sección de Contador y Filtros (Control) --- */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          {/* Muestra el contador de tareas pendientes */}
          <span className="badge bg-info text-dark">
            {activeCount} Compras pendientes
          </span>

          {/* Botones de Filtro. Al hacer click, cambian el estado 'filter' con setFilter() */}
          <div>
            {/* El botón activo tiene la clase 'btn-dark' de Bootstrap */}
            <button
              className={`btn btn-sm me-2 ${filter === 'all' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setFilter('all')}
            >
              Todas
            </button>
            <button
              className={`btn btn-sm me-2 ${filter === 'active' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setFilter('active')}
            >
              Activas
            </button>
            <button
              className={`btn btn-sm ${filter === 'completed' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setFilter('completed')}
            >
              Completadas
            </button>
          </div>
        </div>
        
        {/* --- Lista de Tareas (Mostrando el resultado del filtro) --- */}
        
        {/* Usamos 'filteredTodos' (la lista ya procesada) para generar la interfaz */}
        {filteredTodos.length > 0 && (
          <ul className="list-group">
            {/* El método 'map' convierte cada tarea en un componente TodoItem */}
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}               // Es necesario para la eficiencia de React
                todo={todo}
                toggleComplete={toggleComplete} // Le pasamos las funciones de App.jsx
                deleteTask={deleteTask}         // para que los botones de la tarea funcionen
              />
            ))}
          </ul>
        )}
        
        {/* Mensajes de retroalimentación cuando no hay tareas que mostrar */}
        {todos.length === 0 && (
             <p className="text-center text-muted">No hay tareas pendientes. ¡Añade una!</p>
        )}
        {filteredTodos.length === 0 && todos.length > 0 && (
            <p className="text-center text-muted">No hay tareas con el filtro actual.</p>
        )}
        
      </div>
    </div>
  );
}

export default App;