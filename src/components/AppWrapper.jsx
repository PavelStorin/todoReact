function AppWrapper ({ children }) {
    return (
        <div className="page">
            <div className="todo">
                {children}
            </div>
        </div>
    )
}

export default AppWrapper;