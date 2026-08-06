import TodoItem from './TodoItem';


function TodoList ({todos}) {
    return (
        <main>
            {todos.map((todo) => (
                <TodoItem 
                key={todo.id} 
                title={todo.title}
                tag={todo.tag}
                date={todo.date}
                priority={todo.priority}
                isCompleted={todo.isCompleted}
                />
            ))}
        </main>
    )
}

export default TodoList;