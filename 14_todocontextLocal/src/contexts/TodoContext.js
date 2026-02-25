import {createContext, useContext} from "react"

//Step 1 : Create Context...store it and export - A Global like area is created where we have to only declare all variables,objects,arrays,functions etc
export const TodoContext = createContext({
    todos: [ //initial declaration for property knowing ex: id is integer
        {
            id: 1,
            todo: " Todo msg",
            completed: false,
        }
    ],
    addTodo: (todo) => {}, //todo is new varaible which is declared earlier which is used in further files
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

//Use Context...store it and export - For using Context
export const useTodo = () => {
    return useContext(TodoContext)
}

//Create Context provider...store it and export - Provider helps to wrap up whole code so it can direct use as like as global area
export const TodoProvider = TodoContext.Provider