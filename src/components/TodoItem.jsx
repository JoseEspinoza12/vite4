import React from 'react';
import PropTypes from 'prop-types'; 

const TodoItem = ({ todo, toggleComplete, deleteTask }) => {
  const taskStyle = todo.completed ? 'text-decoration-line-through text-muted' : '';

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {/* Contenido de la Tarea */}
      <span 
        className={`${taskStyle} flex-grow-1 me-3`} // <- AÑADE: flex-grow-1 y me-3
        style={{ cursor: 'pointer' }} 
        onClick={() => toggleComplete(todo.id)}
        >
        {todo.text}
        </span>


      {/* Botones de Acción */}
      <div>
        {/* Botón de Completar/Deshacer */}
        <button
          className={`btn btn-sm me-2 ${todo.completed ? 'btn-warning' : 'btn-success'}`}
          onClick={() => toggleComplete(todo.id)}
        >
          {todo.completed ? 'Deshacer' : 'Completar'}
        </button>

        {/* Botón de Eliminar */}
        <button
          className="btn btn-danger btn-sm"
          onClick={() => deleteTask(todo.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
};

// Definición de PropTypes
TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  toggleComplete: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
};

export default TodoItem;