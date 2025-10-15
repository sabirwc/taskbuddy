import React from 'react'

export default function Tasklist({tasks, updateTask, deleteTask}) {
  const toggleComplete = (index) => {
    const updatedTask = {...tasks[index], completed: ! tasks[index].completed}
    updateTask(updatedTask);
  }
  return (
    <div>
      <ul>
        {tasks.map((task,index)=>{
          <li key={index}>
            <div>
              <span>{task.text}</span>
              <small>({task.priority} ,{task.category})</small>
            </div>

            <div>
              <button onClick={() => toggleComplete(index)}>
                {task.completed ? "undo" : "complete"}
                </button>
              <button>Delete</button>
            </div>
          </li>

        })}
      </ul>
    </div>
  )
}

KodNest Classes 18:26
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import ProgressTracker from './components/ProgressTracker'
import { useEffect, useState } from 'react';
export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
  });

  const addTask = (task)=>{
    setTasks([...tasks, task])
  }

  const updateTask = (updatedTask, index)=>{
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index)=>{
    setTasks(tasks.filter((_, i) => i !=index))
   }

  return (
    <div className='App'>
      <header>
        <h1 className='title'>TaskBuddy</h1>
        <p className='tagline'>Your friendly Task Manager</p>
      </header>
      <TaskForm addTask = {addTask}/>
      <TaskList tasks = {tasks}
      updateTask = {updateTask}
      deleteTask = {deleteTask} />
      <ProgressTracker />
    </div>

  )
}

import Taskform from './components/Taskform'
import Tasklist from './components/Tasklist'
import Progresstracker from './components/Progresstracker'
import { useEffect, useState } from 'react'

export default function App() {

  const [tasks, settasks] = useState([]);

  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
  })

  const addTask = (task) => {
    settasks([...tasks,task]);
  }

  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    settasks(newtask);
  }

  const deleteTask = (index) => {
    settasks(tasks.filter((_,i) => i != index));
  }

  return (
    <div>
      <h1>Task Buddy</h1>
      <p>Your friendly Task Manager</p>
      <Taskform addTask={addTask}/>
      <Tasklist tasks = {tasks} 
      updateTask = {updateTask}
      deleteTask = {deleteTask}/>
      <Progresstracker />
      <button>Clear all Tasks</button>
    </div>
  )
}