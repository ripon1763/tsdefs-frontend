// src/LoginPage.jsx
import { useState, useEffect } from "react";
import { useLogin, useNotify, Notification, useAuthState, useRedirect } from "react-admin";
import { Card, CardContent, TextField, Button, Select, MenuItem, InputLabel, FormControl } from "@mui/material";

const LoginPage = () => {
  const login = useLogin();
  const notify = useNotify();
  const { authenticated } = useAuthState();
  const redirect = useRedirect();

  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
  });

  // Redirect logged-in users to employee list
  useEffect(() => {
    if (authenticated) {
      redirect("/employees");
    }
  }, [authenticated, redirect]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      fetch("http://localhost:8080/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role_id: 2, // default role
          department: form.department,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.status === "success") {
            notify("Registration successful, please login", { type: "info" });
            setIsRegister(false);
          } else {
            console.log("Registration error:", res);
            notify(res.error, { type: "warning" });
          }
        });
    } else {
      login({ username: form.email, password: form.password }).catch(() =>
        notify("Invalid credentials", { type: "warning" })
      );
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", justifyContent: "center", alignItems: "center" }}>
      <Card style={{ width: 400 }}>
        <CardContent>
          <h2>{isRegister ? "Register" : "Login"}</h2>
          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <TextField
                  label="Name *"
                  value={form.name}
                  required
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  fullWidth
                  margin="normal"
                />
                <FormControl fullWidth margin="normal" required>
                  <InputLabel id="department-label">Department *</InputLabel>
                  <Select
                    labelId="department-label"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                  >
                    <MenuItem value=""><em>Select Department</em></MenuItem>
                    <MenuItem value="Sales">Sales</MenuItem>
                    <MenuItem value="Marketing">Marketing</MenuItem>
                    <MenuItem value="HR">HR</MenuItem>
                    <MenuItem value="Software Development">Software Development</MenuItem>
                  </Select>
                </FormControl>
              </>
            )}
            <TextField
              label="Email *"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Password *"
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              fullWidth
              margin="normal"
            />
            <Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: 20 }}>
              {isRegister ? "Register" : "Login"}
            </Button>
          </form>
          <Button
            onClick={() => setIsRegister(!isRegister)}
            color="secondary"
            style={{ marginTop: 10 }}
          >
            {isRegister ? "Already have an account? Login" : "New user? Register"}
          </Button>
        </CardContent>
      </Card>
      <Notification />
    </div>
  );
};

export default LoginPage;
