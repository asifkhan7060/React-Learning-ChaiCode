import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext';

function TodoForm() {
    const [todo, setTodo] = useState("") //setting from line 25 & using todo in line 12,14 & 24

    const {addTodo} = useTodo() //Here we are using Context..the addTodo which is declared in context is now in used...

    const add = (e) => {
      e.preventDefault() //if there is already value exist then remove it

      if (!todo) return

      addTodo({ todo, completed: false}) //todo(recent filled input) is added..
      setTodo("") //after adding the text removes from input field
    }

  return (
      <form onSubmit={add}  className="flex">
          <input
              type="text"
              placeholder="Write Todo..."
              className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
              value={todo} //showing the recent filled input
              onChange={(e) => setTodo(e.target.value)} //setting the recent input
          />
          <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
              Add
          </button>
      </form>
  );
}

export default TodoForm;