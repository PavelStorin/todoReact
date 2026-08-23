export default function FilterButtons ({ currentFilter, onFilterChange }) {
    return (
        <div className="filter-group">
            <label className={`filter-label ${currentFilter === 'all' ? 'active' : ''}`}>
                <input 
                    type="radio" 
                    name="task-filter" 
                    value="all" 
                    checked={currentFilter === 'all'}
                    onChange={(e) => onFilterChange(e.target.value)}
                />
                All
            </label>
            <label className={`filter-label ${currentFilter === 'active' ? 'active' : ''}`}>
                <input 
                    type="radio" 
                    name="task-filter" 
                    value="active" 
                    checked={currentFilter === 'active'}
                    onChange={(e) => onFilterChange(e.target.value)}
                />
                Active
            </label>
            <label className={`filter-label ${currentFilter === 'completed' ? 'active' : ''}`}>
                <input 
                    type="radio" 
                    name="task-filter" 
                    value="completed" 
                    checked={currentFilter === 'completed'}
                    onChange={(e) => onFilterChange(e.target.value)}
                />
                Completed
            </label>
        </div>
    );    
}