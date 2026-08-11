function Header ({totalTask}) {
    return (
        <header className="header">
            <div>
                <h1>Todo List</h1>
                <p>Stay focused. Finish one task at a time.</p>
            </div>
            <div className="counter">
                <span>{totalTask}</span>
                <small>tasks</small>
            </div>
        </header>
    )
}

export default Header;