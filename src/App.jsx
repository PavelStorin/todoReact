import AppWrapper from './components/AppWrapper';
import Header from './components/Header';
import TodoList from './components/TodoList';
import { todos } from './components/utils/constant';
import './App.css';

function App() {
  return (
    <AppWrapper>
      <Header totalTask={todos.length}/>
      <TodoList todos={todos}></TodoList>
    </AppWrapper>
  )
}

export default App;
