import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [inputs, setInputs] = useState({ email: "", password: "" });
  const [loginRole, setLoginRole] = useState("customer");
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const inputHandler = (event) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value });
  };

  const signinHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "https://bookstall-92fl.vercel.app/customers/login",
        { ...inputs, role: loginRole }
      );
      const { success, user, message } = response.data;

      if (!success || !user) {
        alert(message || "Login failed");
        return;
      }

      if (user.role !== loginRole) {
        const accountRole = user.role || "a different role";
        alert(`This account is registered as ${accountRole}. Use Switch user to select that role.`);
        return;
      }

      localStorage.setItem("customerId", user._id);
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user.role);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #fff4eb 0%, #fff2e6 100%)",
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box component="form" onSubmit={signinHandler} sx={{ mt: 2 }}>
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="h3" sx={{ fontWeight: 700, color: "#65350F", mb: 1 }}>
              Welcome Back
            </Typography>
            <Typography sx={{ color: "#a0522d", fontSize: "1rem" }}>
              Sign in to your bookstall account
            </Typography>
          </Box>

          <Box sx={{ textAlign: "center", mb: 2 }}>
            <Button
              type="button"
              size="small"
              onClick={() => setShowRoleSwitcher((visible) => !visible)}
              aria-expanded={showRoleSwitcher}
              aria-controls="login-role-selector"
            >
              {showRoleSwitcher ? "Hide user options" : "Switch user"}
            </Button>
          </Box>

          {showRoleSwitcher && (
            <FormControl fullWidth variant="standard" sx={{ mb: 2 }}>
              <InputLabel id="login-role-label">Sign in as</InputLabel>
              <Select
                labelId="login-role-label"
                id="login-role-selector"
                value={loginRole}
                label="Sign in as"
                onChange={(event) => setLoginRole(event.target.value)}
              >
                <MenuItem value="customer">Customer</MenuItem>
                <MenuItem value="staff">Staff</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
          )}

          <TextField
            fullWidth
            required
            name="email"
            label="Email"
            type="email"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.email}
          />
          <TextField
            fullWidth
            required
            name="password"
            label="Password"
            type="password"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.password}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              mt: 5,
              py: 1.2,
              backgroundColor: "#F18966",
              color: "#fff",
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: 1,
              "&:hover": { backgroundColor: "#a0522d" },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Typography sx={{ mt: 4, textAlign: "center", color: "#666" }}>
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#F18966",
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              Register here
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;
