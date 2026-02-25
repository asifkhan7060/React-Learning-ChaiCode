import { useState, useEffect } from "react";
import { TodoProvider } from "./contexts";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {

  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {  //todo is individual item received from todoform.jsx
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]); //todos is array that stores more items so to use previous item of array we used prev , here todo reveives only msg and checkbox info so we spread out both and adds id 
    // ... is a spread operator used to spread out the items
  };

  const updateTodo = (id, todo) => { //todo is individual item received from todoitem.jsx
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)) //map is used to iterate items , prevTodo is varaible that stores previous items 
    );
  };

  const deleteTodo = (id) => { 
    setTodos((prev) => prev.filter((todo) => todo.id !== id)); // filter are used to regenerate all items as a copy only removing the indicated id
  };

  const toggleComplete = (id) => {
    //console.log(id);
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo
      )
    );
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos")); //a local storage is provided

    if (todos && todos.length > 0) { //checks wheter todos is empty or filled
      setTodos(todos); //here local storage stores todos so when page refreshed it can resued 
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos)); //When page refreshed the local storage sets its stored todos
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here : Bcz of mutiple items we loop it*/} 
            {todos.map((stored) => ( //mapping of all stored todo to present on page 
              <div key={stored.id} className="w-full">
                <TodoItem todo={stored} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
