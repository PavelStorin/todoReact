import { useState } from 'react'
import AppWrapper from './components/AppWrapper';
import Header from './components/Header'
import TodoList from './components/TodoList';
import './App.css'

function App() {
  const [todos] = useState([
    { id: 1, title: "Learn JSX", tag: "React", date: "Today", priority: "High", isCompleted: true },
    { id: 2, title: "Read React Docs", tag: "Docs", date: "Tomorrow", priority: "Medium", isCompleted: false },
    { id: 3, title: "Build Todo App", tag: "Frontend", date: "Friday", priority: "High", isCompleted: false },
    { id: 4, title: "Configure ESLint", tag: "Tooling", date: "Yesterday", priority: "Low", isCompleted: true },
  ]);

  return (
    <AppWrapper>
      <Header totalTask={todos.length}/>
      <TodoList todos={todos}></TodoList>
    </AppWrapper>
  )
}

export default App
