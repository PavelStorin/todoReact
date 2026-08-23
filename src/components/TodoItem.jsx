function TodoItem ({ title, isDone, date, id, priority, onDeleteTaskButtonClick, onTaskCompleteChange, onTaskPriorityChange }) {
    return (
        // <article className={`task ${isCompleted ? 'completed' : ''}`}>
        //     <div className="left">
        //         <div className={`status ${isCompleted ? 'done' : ''}`}></div>
        //         <div>
        //             <h3>{title}</h3>
        //             <div className="meta">
        //                 <span>{date}</span>
        //             </div>
        //         </div>
        //     </div>
        //     <div className="right">
        //         <span className={`priority ${priority.toLowerCase()}`}>{priority}</span>
        //     </div>
        // </article>

    <article className={`task ${isDone ? 'completed' : ''}`}>
        <div className="left">
            <label className="checkbox-custom">
                <input 
                    className="checkbox-hidden" 
                    type="checkbox" 
                    checked={isDone}
                    onChange={(e) => onTaskCompleteChange(id, e.target.checked)}
                />
                <span className="custom-box"></span>
            </label>

            <div>
                <h3>{title}</h3>
                <div className="meta">
                    <span>{date}</span> 
                </div>
            </div>
        </div>
        <div className="right">
            <select 
                className={`priority ${priority}`}
                value={priority} 
                onChange={(e) => onTaskPriorityChange(id, e.target.value)}
             >
                <option value="" disabled>Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
            <button 
                type="button"
                onClick={() => onDeleteTaskButtonClick(id)}
            >Delete
            </button>
        </div>
    </article>
  );
}


export default TodoItem;