import { useState } from "react";
import Tag from "./Tag";
import "./TaskForm.css";

const TaskForm = ({ setTasks }) => {
  const [taskData, setTaskData] = useState({
    task: "",
    status: "todo",
    tags: [],
  });

  // Check Selected Tag
  const checkTag = (tag) => {
    return taskData.tags.some((item) => item === tag);
  };

  // Input & Select Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setTaskData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskData.task.trim() === "") return;

    setTasks((prev) => {
      return [
        ...prev,
        {
          id: Date.now(),
          ...taskData,
        },
      ];
    });

    // Reset Form
    setTaskData({
      task: "",
      status: "todo",
      tags: [],
    });
  };

  // Select Tags
  const selectTag = (tag) => {
    if (taskData.tags.some((item) => item === tag)) {
      const filterTags = taskData.tags.filter((item) => item !== tag);

      setTaskData((prev) => {
        return {
          ...prev,
          tags: filterTags,
        };
      });
    } else {
      setTaskData((prev) => {
        return {
          ...prev,
          tags: [...prev.tags, tag],
        };
      });
    }
  };

  return (
    <header className="app_header">
      <form onSubmit={handleSubmit}>
        {/* Input */}
        <input
          type="text"
          className="task_input"
          name="task"
          placeholder="Enter Your Task"
          required
          value={taskData.task}
          onChange={handleChange}
        />

        <div className="task_form_bottom_line">
          {/* Tags */}
          <div className="tags">
            <Tag
              tagName="HTML"
              selectTag={selectTag}
              selected={checkTag("HTML")}
            />

            <Tag
              tagName="CSS"
              selectTag={selectTag}
              selected={checkTag("CSS")}
            />

            <Tag
              tagName="JavaScript"
              selectTag={selectTag}
              selected={checkTag("JavaScript")}
            />

            <Tag
              tagName="React"
              selectTag={selectTag}
              selected={checkTag("React")}
            />
          </div>

          {/* Actions */}
          <div className="actions">
            <select
              className="task_status"
              name="status"
              value={taskData.status}
              onChange={handleChange}
            >
              <option value="todo">To do</option>
              <option value="doing">Doing</option>
              <option value="done">Done</option>
            </select>

            <button type="submit" className="task_submit">
              Add Task
            </button>
          </div>
        </div>
      </form>
    </header>
  );
};

export default TaskForm;
