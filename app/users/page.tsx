"use client"
import { useEffect, useState } from "react"

const Todo = () => {
  const [todos, setTodos] = useState([])
  const url = "https://jsonplaceholder.typicode.com/todos"

  useEffect(() => {
    const fetchTodo = async () => {
      const res = await fetch(url);
      const data = await res.json()
      console.log(data)
      setTodos(data);
    };
    fetchTodo();
  }, []);

  return (
    <ul>
      {todos.map((todo: any) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}

export default Todo