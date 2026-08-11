function TodoItem ({ title, tag, date, priority, isCompleted }) {
    return (
        <article className={`task ${isCompleted ? 'completed' : ''}`}>
            <div className="left">
                <div className={`status ${isCompleted ? 'done' : ''}`}></div>
                <div>
                    <h3>{title}</h3>
                    <div className="meta">
                        <span className={`tag ${tag.toLowerCase()}`}>{tag}</span>
                        <span>{date}</span>
                    </div>
                </div>
            </div>
            <div className="right">
                <span className={`priority ${priority.toLowerCase()}`}>{priority}</span>
            </div>
        </article>
    )
}

export default TodoItem;