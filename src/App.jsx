import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform';
import Tasklist from './Components/Tasklist';
import ProgressTracker from './Components/ProgressTracker';
import './style.css';

export default function App() {
  const [tasks,setTasks] = useState([]);
  useEffect(() => {
localStorage.setItem("tasks", JSON.stringify(tasks));
  })
  const addTask = (task) => {
    setTasks([...tasks,task]);
  }
 
    const updateTask = (updatedTask, index)=>{
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index)=>{
    setTasks(tasks.filter((_, i) => i !=index))
   }
   const clearTasks = () => {
    setTasks([]);
   }
  return (
    <div className='App'>
      <h1 className='title'>Task Buddy</h1>
      <p className='tagline'>Your Friendly Task Manager</p>
      <Taskform addTask={addTask}/>
      <Tasklist tasks={tasks} updateTask={updateTask} deleteTask={deleteTask}/>
      <ProgressTracker tasks={tasks}/>
      {tasks.length > 0 && (<button onClick={clearTasks} className='clear-btn'>Clear All Tasks</button>)}
     
    </div>
  )
}

