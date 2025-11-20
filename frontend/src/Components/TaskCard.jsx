import React, { useState } from "react";
import { updateTask, deleteTask } from "../Services/taskService";
import styled from "styled-components";

const Card = styled.div`
  border: 1px solid #ddd;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
`;
const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TaskCard = ({ task, refresh }) => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
  });

  const save = async () => {
    if (!form.title.trim()) return alert("Title required");
    try {
      await updateTask(task._id, form);
      setEditing(false);
      refresh();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  const remove = async () => {
    if (!confirm("Delete this task?")) return;
    try {
      await deleteTask(task._id);
      refresh();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <Card>
      {editing ? (
        <>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <Row>
            <div>
              <button onClick={save}>Save</button>
              <button onClick={() => setEditing(false)}>Cancel</button>
            </div>
            <div>
              <small>
                Created: {new Date(task.createdAt).toLocaleString()}
              </small>
            </div>
          </Row>
        </>
      ) : (
        <>
          <Row>
            <div>
              <h4 style={{ margin: "0 0 6px 0" }}>{task.title}</h4>
              <p style={{ margin: 0 }}>{task.description}</p>
              <p style={{ marginTop: 6 }}>
                Status: <strong>{task.status}</strong>
              </p>
            </div>
            <div>
              <button onClick={() => setEditing(true)}>Edit</button>
              <button onClick={remove} style={{ marginLeft: 8 }}>
                Delete
              </button>
            </div>
          </Row>
        </>
      )}
    </Card>
  );
};

export default TaskCard;
