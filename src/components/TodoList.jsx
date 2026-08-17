import TodoItem from './TodoItem';

function TodoList ({ tasks = [] }) { 
    return (
        <main>
            {tasks.map((task) => (
                <TodoItem 
                  key={task.id} 
                  title={task.title}
                  isDone={task.isDone}
                  date={task.date}
                />
            ))}
        </main>
    )
}

export default TodoList;