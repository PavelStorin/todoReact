import { useState } from 'react'
import './App.css'

function App() {
  
  return (
  <div className="page">
    <div className="todo">
      <header className="header">
        <div>
          <h1>Todo List</h1>
          <p>Stay focused. Finish one task at a time.</p>
        </div>
        <div className="counter">
          <span>4</span>
          <small>tasks</small>
        </div>
      </header>
      <main>
        <article className="task completed">
          <div className="left">
            <div className="status done" />
            <div>
              <h3>Learn JSX</h3>
              <div className="meta">
                <span className="tag react">React</span>
                <span>Today</span>
              </div>
            </div>
          </div>
          <div className="right">
            <span className="priority high">High</span>
          </div>
        </article>
        <article className="task">
          <div className="left">
            <div className="status" />
            <div>
              <h3>Read React Docs</h3>
              <div className="meta">
                <span className="tag docs">Docs</span>
                <span>Tomorrow</span>
              </div>
            </div>
          </div>
          <div className="right">
            <span className="priority medium">Medium</span>
          </div>
        </article>
        <article className="task">
          <div className="left">
            <div className="status" />
            <div>
              <h3>Build Todo App</h3>
              <div className="meta">
                <span className="tag frontend">Frontend</span>
                <span>Friday</span>
              </div>
            </div>
          </div>
          <div className="right">
            <span className="priority high">High</span>
          </div>
        </article>
        <article className="task completed">
          <div className="left">
            <div className="status done" />
            <div>
              <h3>Configure ESLint</h3>
              <div className="meta">
                <span className="tag tooling">Tooling</span>
                <span>Yesterday</span>
              </div>
            </div>
          </div>
          <div className="right">
            <span className="priority low">Low</span>
          </div>
        </article>
      </main>
    </div>
  </div>
  )
}

export default App
