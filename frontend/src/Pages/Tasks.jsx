import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 5; // tasks per page

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      alert("Backend not running.");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // 1. Filter tasks
  const filteredTasks =
    status === "all" ? tasks : tasks.filter((task) => task.status === status);

  // 2. Pagination rules
  const start = (page - 1) * limit;
  const paginatedTasks = filteredTasks.slice(start, start + limit);

  return (
    <Wrapper>
      <h2>Task Manager .🤠</h2>

      <TaskForm refresh={loadTasks} />

      <Filter status={status} setStatus={setStatus} />

      {paginatedTasks.map((task) => (
        <TaskCard key={task._id} task={task} refresh={loadTasks} />
      ))}

      <Pagination
        total={filteredTasks.length}
        limit={limit}
        page={page}
        setPage={setPage}
      />
    </Wrapper>
  );
};

export default Tasks;
