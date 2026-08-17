function TodoItem ({ title, isDone, date }) {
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
            <div className={`status ${isDone ? 'done' : ''}`}></div>
            <div>
                <h3>{title}</h3>
                <div className="meta">
                    <span>{date}</span> 
                </div>
            </div>
        </div>
         <div className="right">
        <span ></span>
      </div>
    </article>
  );
}


export default TodoItem;