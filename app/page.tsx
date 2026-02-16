"use client"
import { ChangeEventHandler, useState } from "react"

const Indexpage = () => {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([
    {id:1, content: 'todo1'},
    {id:2, content: 'todo2'},
    {id:3, content: 'todo3'},
  ])

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) =>{
    setTodo(event.target.value)
  }

  const addTodo = () => {
    setTodos([{ id: todos.length + 1, content: todo}, ...todos])
    setTodo('')
  }

  return (
    <>
      <input type="text" onChange={handleTodoFormChanged} value={todo} />
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {
          todos.map(todo => <li key={todo.id}>{todo.content}</li>)
        }
      </ul>
    </>
  )
}

export default Indexpage