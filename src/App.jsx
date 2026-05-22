import { useEffect, useState } from "react";

import todo from "./assets/direct-hit.png";
import doing from "./assets/glowing-star.png";
import done from "./assets/check-mark-button.png";

import "./App.css";

import TaskColumn from "./components/TaskColumn";
import TaskForm from "./components/TaskForm";

// Get Old Tasks
const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];

const App = () => {
  const [tasks, setTasks] = useState(oldTasks);

  // Save Tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Delete Task
  const handleDelete = (taskIndex) => {
    const newTasks = tasks.filter((task, index) => index !== taskIndex);

    setTasks(newTasks);
  };

  return (
    <div className="app">
      <TaskForm setTasks={setTasks} />

      <main className="app_main">
        <TaskColumn
          tagName="To do"
          icons={todo}
          tasks={tasks}
          status="todo"
          handleDelete={handleDelete}
        />

        <TaskColumn
          tagName="Doing"
          icons={doing}
          tasks={tasks}
          status="doing"
          handleDelete={handleDelete}
        />

        <TaskColumn
          tagName="Done"
          icons={done}
          tasks={tasks}
          status="done"
          handleDelete={handleDelete}
        />
      </main>
    </div>
  );
};

export default App;
