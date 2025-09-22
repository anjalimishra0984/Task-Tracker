import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import CategoryPanel from "../components/CategoryPanel";
import { TaskService } from "../services/TaskService";

const FILTERS = {
  ALL: "all",
  COMPLETED: "completed",
  PENDING: "pending",
};

const Home = () => {
  //local state for tasks, fillter, edit, and category panel
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [editingTask, setEditingTask] = useState(null);
  const [showCategories, setShowCategories] = useState(false);
  const [searchText, setSearchText] = useState("");

  const isInitialLoad = useRef(true);

  //load tasks from localstorage on 1st render
  useEffect(() => {
    const savedTasks = TaskService.get();
    setTasks(savedTasks);
  }, []);

  //save tasks whenever it change, skip 1st render
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    TaskService.save(tasks);
  }, [tasks]);

  /**
   * Adds new task to task list
   * @param {Object} task - task object
   */
  const addTask = useCallback((task) => {
    setTasks((prev) => [task, ...prev]);
  }, []);

  /**
   * update existing task to task list
   * @param {object} updatedTask - updated task object
   */
  const updateTask = useCallback((updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
    setEditingTask(null);
  }, []);

  /**
   * delete task from list by id
   * @param {string} id - id of the task to del
   */
  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /**
   * toggles  completion states of a task
   * @param {string} id - id of  task to toggle
   */
  const toggleComplete = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  /**
   * clear all tasks from list
   */
  const clearAll = useCallback(() => setTasks([]), []);

  const filteredTasks = useMemo(() => {
    let result = tasks;

    // apply filter by status
    if (filter === FILTERS.COMPLETED) {
      result = result.filter((t) => t.completed);
    } else if (filter === FILTERS.PENDING) {
      result = result.filter((t) => !t.completed);
    }

    if (searchText.trim()) {
      const lower = searchText.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(lower));
    }

    return result;
  }, [tasks, filter, searchText]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  return (
    <div className="main-container">
      <div className="left-container">
        <h1 className="app-title">Task Tracker</h1>

        <TaskForm
          addTask={addTask}
          updateTask={updateTask}
          editingTask={editingTask}
          cancelEdit={() => setEditingTask(null)}
        />
        {/*progress bar */}
        {tasks.length > 0 && (
          <div className="progress-section">
            <div className="progress-text">{`${completedCount} / ${tasks.length} Completed`}</div>
            <div className="progress-bar">
              <div
                style={{ width: `${progressPercent}%` }}
                className="progress-bar-fill"
              >
                {progressPercent}%
              </div>
            </div>
          </div>
        )}

        {/* Controls: Search only */}
        <div className="controls">
          <input
            type="text"
            placeholder="Search tasks..."
            className="search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        {/*filter buttons */}
        {tasks.length > 0 && (
          <div className="filter-buttons">
            {Object.values(FILTERS).map((f) => (
              <button
                key={f}
                className={filter === f ? "btn-filter active" : "btn-filter"}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        )}

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          toggleComplete={toggleComplete}
          editTask={setEditingTask}
          deleteTask={deleteTask}
        />

        {tasks.length > 0 && (
          <button className="clear-button" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      <CategoryPanel
        tasks={tasks}
        toggleComplete={toggleComplete}
        editTask={setEditingTask}
        deleteTask={deleteTask}
        show={showCategories}
        onClose={() => setShowCategories(false)}
      />

      <button
        className="toggle-panel-btn"
        onClick={() => setShowCategories((prev) => !prev)}
      >
        {showCategories ? "Close Categories" : "Categories"}
      </button>
    </div>
  );
};
export default Home;
