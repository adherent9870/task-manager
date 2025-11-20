import React, { useState } from "react";
import { createTask } from "../Services/taskService";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
`;
const Input = styled.input`
  padding: 8px;
  flex: 1;
  min-width: 200px;
`;
const Select = styled.select`
  padding: 8px;
`;
const Button = styled.button`
  padding: 8px 12px;
  cursor: pointer;
`;

const TaskForm = ({ refresh }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Title cannot be empty");
    try {
      await createTask(form);
      setForm({ title: "", description: "", status: "pending" });
      refresh();
    } catch (err) {
      console.error(err);
      alert("Cannot create task");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <Input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <Select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </Select>
      <Button type="submit">Add</Button>
    </Form>
  );
};

export default TaskForm;
