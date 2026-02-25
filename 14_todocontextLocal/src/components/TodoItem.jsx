// import React, { useState } from 'react'
// import { useTodo } from '../contexts/TodoContext';

// function TodoItem({ todo }) { // Passed from App.jsx

//   const [isTodoEditable, setIsTodoEditable] = useState(false)
//   const [todoMsg, setTodoMsg] = useState(todo.todo)

//   const {updateTodo, deleteTodo, toggleComplete} = useTodo() //Here we are using Context..all function except addtodo which is declared in context is now in used...

//   const editTodo = () => {
//     updateTodo(todo.id, {...todo, todo: todoMsg})
//     setIsTodoEditable(false)
//   }

//   const toggleCompleted = () => {
//     //console.log(todo.id);
//     toggleComplete(todo.id)
//   }

//   return (
//       <div
//           className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
//               todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
//           }`}
//       >
//         {/* Checkbox */}
//           <input
//               type="checkbox"
//               className="cursor-pointer"
//               checked={todo.completed}
//               onChange={toggleCompleted}
//           />

//           {/* Edit input */}
//           <input
//               type="text"
//               className={`border outline-none w-full bg-transparent rounded-lg ${
//                   isTodoEditable ? "border-black/10 px-2" : "border-transparent"
//               } ${todo.completed ? "line-through" : ""}`}
//               value={todoMsg}
//               onChange={(e) => setTodoMsg(e.target.value)}
//               readOnly={!isTodoEditable}
//           />

//           {/* Edit, Save Button */}
//           <button
//               className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
//               onClick={() => {
//                   if (todo.completed) return;

//                   if (isTodoEditable) {
//                       editTodo();
//                   } else setIsTodoEditable((prev) => !prev);
//               }}
//               disabled={todo.completed}
//           >
//               {isTodoEditable ? "📁" : "✏️"}
//           </button>

//           {/* Delete Todo Button */}
//           <button
//               className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
//               onClick={() => deleteTodo(todo.id)}
//           >
//               ❌
//           </button>
//       </div>
//   );
// }

// export default TodoItem;

















import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext';


// TodoItem receives "todo" from App.jsx as a PROP
// App.jsx: todos.map(todo => <TodoItem todo={todo} />)
// So here: { todo } = 1 single todo object from todos state array
function TodoItem({ todo }) {

 
  const [isTodoEditable, setIsTodoEditable] = useState(false)
  const [todoMsg, setTodoMsg] = useState(todo.todo)

  const { updateTodo, deleteTodo, toggleComplete } = useTodo() //Here we are using Context..all function except addtodo which is declared in context is now in used...

  // Called when SAVE button clicked after editing text
  const editTodo = () => {
    // Update todo in global todos array
    // Keep same object values except replace todo text with edited one
    updateTodo(todo.id, { ...todo, todo: todoMsg })

    // After updating, turn editing mode OFF
    setIsTodoEditable(false)
  }


  // Called when checkbox is clicked
  // Only toggles the "completed" status of this todo
  const toggleCompleted = () => {
    toggleComplete(todo.id)
  }


  // UI part starts here
  return (
    // Whole row container
    // Background color will change based on completion status
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black ${
        todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >

      {/* Checkbox to mark completed / not completed */}
      <input
        type="checkbox"
        className="cursor-pointer"
        checked={todo.completed} // UI reflects current completed state
        onChange={toggleCompleted} // When clicked, calls toggle function
      />

      {/* Input box showing todo text */}
      {/* If completed → text cut line (line-through) */}
      {/* If not editing → readOnly TRUE = user can't type */}
      <input
        type="text"
        className={`border outline-none w-full bg-transparent rounded-lg ${
          isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        value={todoMsg} // Local UI state holds text
        onChange={(e) => setTodoMsg(e.target.value)} // Update text while typing
        readOnly={!isTodoEditable} // Only editable in edit mode
      />

      {/* Edit / Save Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          // If already completed, can't edit at all
          if (todo.completed) return;

          // If already in edit mode → save
          if (isTodoEditable) {
            editTodo();
          } else {
            // If not in edit mode → enable edit mode
            setIsTodoEditable((prev) => !prev);
          }
        }}
        disabled={todo.completed} // disable button if completed
      >
        {/* Icon changes: ✏️ for edit | 📁 for save */}
        {isTodoEditable ? "📁" : "✏️"}
      </button>

      {/* Delete Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => deleteTodo(todo.id)} // Remove this item by ID
      >
        ❌
      </button>

    </div>
  );
}

// Exporting component to use in App.jsx
export default TodoItem;




