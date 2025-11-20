import { useAuth } from "./Context/AuthContext";
import Login from "./Pages/Login";
import Tasks from "./Pages/Tasks";

const App = () => {
  const { loggedIn } = useAuth();
  return loggedIn ? <Tasks /> : <Login />;
};

export default App;
