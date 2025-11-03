import React, { useState } from 'react'
import './Task.css'
const TaskItem = () => {
    const [tasks, setTask] = useState(["I want to Study Well"])
    const [newTask, setNewTask] = useState("")
    function handleinput(e) {
        setNewTask(e.target.value)
    }
    function addTask() {
        if (newTask.trim() != "") {
            setTask(t => [...t, newTask])
            setNewTask("")
        }
    }
    function taskup(index) {
        if (index > 0) {
            const ut = [...tasks];
            [ut[index], ut[index - 1]] = [ut[index - 1], ut[index]]
            setTask(ut)
        }

    }
    function taskdown(index) {
        if (index < tasks.length - 1) {
            const ut = [...tasks];
            [ut[index], ut[index + 1]] = [ut[index + 1], ut[index]]
            setTask(ut)
        }
    }
    function deleteTask(index) {
        const updatedtask = tasks.filter((_, i) => i !== index)
        setTask(updatedtask)
    }
    return (
        <div className="to-do-list">
            <h1>My To-Do List</h1>
            <div>
                <input type='text' placeholder='Enter a task...' value={newTask} onChange={handleinput} />
                <button className='add-buttonn' onClick={
                    addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task, index) =>
                    <li key={index}>
                        <span className='text'>{task}</span>
                        <button
                            className='delete-butoon'
                            onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                        <button
                            className='move-butoon'
                            onClick={() => taskdown(index)}>
                            Move-TaskDown
                        </button>
                        <button
                            className='move-butoon'
                            onClick={() => taskup(index)}>
                            Move-TaskUp
                        </button>
                    </li>
                )}
            </ol>
        </div >
    )
}

export default TaskItem
