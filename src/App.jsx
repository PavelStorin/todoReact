import { useState } from 'react';
import AppWrapper from './components/AppWrapper';
import Header from './components/Header';
import TodoList from './components/TodoList';
import './App.css';

function App() {

  const [tasks, setTasks] = useState([])
  const [newTasksTitle, setNewTaskTitle] = useState('')
  const [filter, setFilter] = useState('all'); 
  
  const addTask = () => {
    if (newTasksTitle.trim().length > 0) {
      const newTasks = {
        id: Date.now().toString(),
        title: newTasksTitle,
        isDone: false,
        date: new Date().toLocaleDateString('ru-RU'),
        priority: 'low',
      }

      setTasks([...tasks, newTasks])
      setNewTaskTitle('')
    }
  }

  const deleteTask = (taskId) => {
    setTasks(
      tasks.filter((task) => task.id !== taskId)
    )
  }

  const toggleTaskComplete = (taskId, isDone) => {
    setTasks (
      tasks.map((task) => {
        if (task.id === taskId) {
          return {...task, isDone}
        }

        return task
      })
    )
  }

  const changeTaskPriority = (taskId, newPriority) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, priority: newPriority };
        }
        return task;
      })
    );
  };

  const getFilteredTasks = () => {
    if (filter === 'active') {
      return tasks.filter(task => !task.isDone); 
    }
    if (filter === 'completed') {
      return tasks.filter(task => task.isDone);
    }
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <AppWrapper>
      <Header 
        totalTask={filteredTasks.length}
        addTask={addTask}
        newTasksTitle={newTasksTitle}
        setNewTaskTitle={setNewTaskTitle}
        currentFilter={filter}
        onFilterChange={setFilter}
      />
      <TodoList 
        tasks={getFilteredTasks()}
        onDeleteTaskButtonClick = {deleteTask}
        onTaskCompleteChange = {toggleTaskComplete}
        onTaskPriorityChange={changeTaskPriority}
      />
    </AppWrapper>
  );
}

export default App;
