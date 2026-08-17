export default function InputWithButton(props) {

  const {
    addTask,
    newTasksTitle,
    setNewTaskTitle
  } = props

  const onSubmit = (e) => {
    e.preventDefault();
    addTask?.();
  }

   return (
    <form className="form" onSubmit={onSubmit}>
      <input 
        type="text" 
        placeholder="Новая задача..." 
        value={newTasksTitle}
        onInput={(e) => setNewTaskTitle(e.target.value)}
      />
      <button 
        type="submit"
      >
        Добавить
      </button>
    </form>
  );
}