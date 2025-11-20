import React, { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import styled from "styled-components";

const Wrapper = styled.div`
  padding: 40px;
  max-width: 400px;
  margin: 40px auto;
`;

const Input = styled.input`
  display: block;
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
`;

const Button = styled.button`
  padding: 8px 12px;
  cursor: pointer;
`;

const Login = () => {
  const { login } = useAuth();
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === "admin123") login();
    else alert("Wrong password. Use: admin123");
  };

  return (
    <Wrapper>
      <h2>Login (dummy)</h2>
      <form onSubmit={handleSubmit}>
        <Input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit">Login</Button>
      </form>
    </Wrapper>
  );
};

export default Login;
