import TodoItem from './TodoItem';

function TodoList ({ tasks = [], onDeleteTaskButtonClick, onTaskCompleteChange, onTaskPriorityChange }) { 
    return (
        <main>
            {tasks.map((task) => (
                <TodoItem 
                  key={task.id} 
                  id={task.id}
                  title={task.title}
                  isDone={task.isDone}
                  date={task.date}
                  priority={task.priority}
                  onDeleteTaskButtonClick={onDeleteTaskButtonClick}
                  onTaskCompleteChange={onTaskCompleteChange}
                  onTaskPriorityChange={onTaskPriorityChange}
                />
            ))}
        </main>
    )
}

export default TodoList;