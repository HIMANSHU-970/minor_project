import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
            }
          : t
      )
    );
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  const saveEdit = () => {
    setTasks(
      tasks.map((t) =>
        t.id === editId
          ? {
              ...t,
              text: editText,
            }
          : t
      )
    );

    setEditId(null);
    setEditText("");
  };

  const completedTasks = tasks.filter(
    (t) => t.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const data = [
    {
      name: "Completed",
      value: completedTasks,
    },
    {
      name: "Pending",
      value: pendingTasks,
    },
  ];

  const COLORS = [
    "#00C49F",
    "#FFBB28",
  ];

  return (
    <div className="todo-page">
      <div className="todo-container">

        <h1>My Todo App</h1>

        <div className="todo-input">
          <input
            type="text"
            placeholder="Enter Task..."
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button onClick={addTask}>
            Add Task
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              color: "white",
              fontSize: "22px",
              fontWeight: "bold",
            }}
          >
            <h3>
              📋 Total Tasks: {tasks.length}
            </h3>

            <h3
              style={{
                color: "#00C49F",
              }}
            >
              ✅ Completed: {completedTasks}
            </h3>

            <h3
              style={{
                color: "#FFBB28",
              }}
            >
              ⏳ Pending: {pendingTasks}
            </h3>
          </div>

          <PieChart
            width={350}
            height={300}
          >
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {data.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[index]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="task-list">

          {tasks.map((t) => (

            <div
              key={t.id}
              className="task-card"
            >

              {editId === t.id ? (

                <input
                  value={editText}
                  onChange={(e) =>
                    setEditText(
                      e.target.value
                    )
                  }
                />

              ) : (

                <span
                  style={{
                    color: "white",
                    fontSize: "18px",
                    textDecoration:
                      t.completed
                        ? "line-through"
                        : "none",
                  }}
                >
                  {t.text}
                </span>

              )}

              <div>

                {editId === t.id ? (

                  <button
                    className="save-btn"
                    onClick={saveEdit}
                  >
                    Save
                  </button>

                ) : (

                  <button
                    className="edit-btn"
                    onClick={() =>
                      startEdit(t)
                    }
                  >
                    Edit
                  </button>

                )}

                <button
                  className="complete-btn"
                  onClick={() =>
                    toggleTask(t.id)
                  }
                >
                  ✓
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(t.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </div>
  );
}

export default Todo;