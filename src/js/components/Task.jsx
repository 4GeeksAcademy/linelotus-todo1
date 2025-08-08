

import React, { useState, useEffect } from 'react';

function Task() {
  // State declarations
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulate API call on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Mock API functions (replace with your actual API calls)
  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - replace with actual API call
      const mockTodos = [
        { id: 1, text: "Create a task", completed: false },
      ];
      
      setTodos(mockTodos);
      setError(null);
    } catch (err) {
      setError('Failed to fetch todos');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle input changes
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  // Add new todo
  const addTodo = async () => {
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(), // Simple ID generation
      text: inputValue,
      completed: false
    };

    try {
      // Add to local state immediately for better UX
      setTodos([...todos, newTodo]);
      setInputValue('');
      
      // Here you would make the API call
      // await createTodoAPI(newTodo);
    } catch (err) {
      // Revert if API call fails
      setTodos(todos);
      setError('Failed to add todo');
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      // Remove from local state immediately
      const updatedTodos = todos.filter(todo => todo.id !== id);
      setTodos(updatedTodos);
      
      // Here you would make the API call
      // await deleteTodoAPI(id);
    } catch (err) {
      // Revert if API call fails
      fetchTodos();
      setError('Failed to delete todo');
    }
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  // Handle add button click
  const handleAddClick = () => {
    addTodo();
  };

  // Handle enter key press
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      addTodo();
    }
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container justify-content-center">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Enter your tasks below!
      </h1>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Add todo input */}
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new task..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleAddClick}
            className="px-4 py-2 bg-blue-500 rounded focus:outline-none"
          >
            <strong>Add</strong>
          </button>
        </div>
      </div>

      {/* Todo list */}
      <div className="space-y-2">
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No tasks yet!</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between p-3 border rounded ${
                todo.completed ? 'bg-gray-50 border-gray-200' : 'border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked= {todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-10 h-10 gap-5"
                />
                <span
                  className={`${
                    todo.completed
                      ? 'line-through text-gray-500'
                      : 'text-gray-800'
                  }`}>
                  {todo.text}
                </span>
              </div>
              <button onClick={() => deleteTodo(todo.id)}
                className="px-2 py-1 rounded"> × </button>
            </div>
          ))
        )}
      </div>

      {/* Todo count */}
      {todos.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 text-center">
          {todos.filter(todo => !todo.completed).length} of {todos.length} Tasks Remaining
        </div>
      )}
    </div>
  );
}

export default Task;
