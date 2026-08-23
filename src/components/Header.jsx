import FilterButtons from "./FilterButtons";
import InputWithButton from "./InputWithButton";

function Header ({totalTask, addTask, newTasksTitle, setNewTaskTitle, currentFilter, onFilterChange}) {
    return (
        <header className="header">
            <div className="top">
                <div>
                    <h1>Todo List</h1>
                    <p>Stay focused. Finish one task at a time.</p>
                </div>
                <div className="counter">
                    <span>{totalTask}</span>
                    <small>tasks</small>
                </div>
            </div>
            <InputWithButton 
                addTask={addTask} 
                newTasksTitle={newTasksTitle} 
                setNewTaskTitle={setNewTaskTitle} 
            />
             <FilterButtons 
              currentFilter={currentFilter} 
              onFilterChange={onFilterChange} 
            />
        </header>
    )
}

export default Header;