export default function InputWithButton({addTask, newTasksTitle, setNewTaskTitle}) {
  const onSubmit = (e) => {
    e.preventDefault();
    addTask?.();
  }

   return (
    <form className="form" onSubmit={onSubmit}>
      <input 
        type="text" 
        placeholder="New task..." 
        value={newTasksTitle}
        onInput={(e) => setNewTaskTitle(e.target.value)}
      />
      <button 
        type="submit"
      >
        Add task
      </button>
    </form>
  );
}