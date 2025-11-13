import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo } from './todos/todoSlice';
import { toggleTheme } from './todos/themeSlice';

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const theme = useSelector((state) => state.theme) // access theme state
  const dispatch = useDispatch();

  console.log(todos);

  const handleAddTodo = () => {
    if (text) {
      dispatch(addTodo(text));
      setText("");
    }
  }

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  }

  const appStyle = { "background": theme === "dark" ? "black" : "white", "color": theme === "dark" ? "white" : "black" };

  return (
    <>
      <div style={appStyle}>
        <h1>Todo App</h1>
        <button onClick={handleToggleTheme}>Switch to {theme === "dark" ? "Light" : "Dark"}Mode</button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='Enter a todo'
        />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>
    </>
  )
}

export default App
