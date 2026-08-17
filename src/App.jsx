import { useState } from 'react';
import AppWrapper from './components/AppWrapper';
import Header from './components/Header';
import TodoList from './components/TodoList';
import './App.css';

function App() {

  const [tasks, setTasks] = useState([])
  const [newTasksTitle, setNewTaskTitle] = useState('')
  
  const addTask = () => {
    if (newTasksTitle.trim().length>0) {
      const newTasks = {
        id: Date.now().toString(),
        title: newTasksTitle,
        isDone: false,
        date: new Date().toLocaleDateString('ru-RU'),
      }

      setTasks([...tasks, newTasks])
      setNewTaskTitle('')
    }
  }

  return (
    <AppWrapper>
      <Header 
        totalTask={tasks.length}
        addTask={addTask}
        newTasksTitle={newTasksTitle}
        setNewTaskTitle={setNewTaskTitle}
      />
      <TodoList tasks={tasks}/>
    </AppWrapper>
  );
}

export default App;
