import React, { useState } from 'react';
import PropTypes from 'prop-types'; 

const TodoForm = ({ addTask }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (taskText.trim()) { 
      addTask(taskText.trim()); 
      setTaskText(''); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe una nueva compra..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Añadir despensa
        </button>
      </div>
    </form>
  );
};

// Definición de PropTypes
TodoForm.propTypes = {
  addTask: PropTypes.func.isRequired,
};

export default TodoForm;