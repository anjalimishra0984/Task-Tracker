import React, { useState, useEffect } from "react";
import { isValidTaskTitle, isValidDeadline } from "../utils/validations";

/**
 * taskform component handles creating & editing tasks
 * @param {Function} addTask - Function to add new task
 * @param {Object|null} editingTask - task being edit
 * @param {Function} updateTask - Function to update existing task
 * @param {Function} cancelTaskEdit - Function to cancel edit mode
 */

const TaskForm = ({ addTask, editingTask, updateTask, cancelEdit }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setCategory(editingTask.category || "Work");
      setDeadline(editingTask.deadline || "");
    } else {
      setTitle("");
      setCategory("Work");
      setDeadline("");
    }
  }, [editingTask]);

  /**
   * handles form submission for adding & updating task
   * @param {object} e - form submit event
   */

  const handleSubmit = (e) => {
    e.preventDefault();

    //alert to handle empty task submit
    if (!isValidTaskTitle(title)) {
      alert("Task must contain characters!");
      return;
    }

    if (!isValidDeadline(deadline)) {
      alert("Invalid deadline date!");
      return;
    }

    //create or update task object
    const newTask = {
      id: editingTask ? editingTask.id : Date.now(),
      title: title.trim(),
      category,
      deadline,
      completed: editingTask ? editingTask.completed : false,
    };

    //update task or add new task
    if (editingTask) {
      updateTask(newTask);
    } else {
      addTask(newTask);
    }

    //reset form after submit
    setTitle("");
    setCategory("Work");
    setDeadline("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label>Task: </label>
        <input
          type="text"
          placeholder="Enter task... "
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label>Category: </label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-field">
        <label>Deadline: </label>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
      </div>

      <div className="form-action">
        <button type="submit" className="Add-update-btn">
          {editingTask ? "Update" : "Add"}
        </button>
        {editingTask && (
          <button type="button" className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
