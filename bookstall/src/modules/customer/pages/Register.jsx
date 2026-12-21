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
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    phonenumber: "",
    password: "",
    confirmpwd: "",
    role: "customer",
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const inputHandler = (event) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    if (inputs.password !== inputs.confirmpwd) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { username, email, phonenumber, password, role } = inputs;
      const response = await axios.post(
        "https://bookstall-92fl.vercel.app/customers/register",
        { username, email, phonenumber, password, role }
      );
      alert(response.data.message || "Registration successful. Please log in.");
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #fff4eb 0%, #fff2e6 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box component="form" onSubmit={submitHandler} sx={{ mt: 1 }}>
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography
              variant="h3"
              sx={{ fontWeight: 700, color: "#65350F", mb: 1 }}
            >
              Join Us
            </Typography>
            <Typography sx={{ color: "#a0522d", fontSize: "1rem" }}>
              Create your {inputs.role} account
            </Typography>
          </Box>

          <FormControl fullWidth variant="standard" sx={{ mt: 2 }}>
            <InputLabel id="registration-role-label">Register as</InputLabel>
            <Select
              labelId="registration-role-label"
              id="registration-role"
              name="role"
              value={inputs.role}
              label="Register as"
              onChange={inputHandler}
              disabled={loading}
            >
              <MenuItem value="customer">Customer</MenuItem>
              <MenuItem value="staff">Staff</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            required
            name="username"
            label="Username"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.username}
          />

          <TextField
            fullWidth
            required
            name="email"
            label="Email"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.email}
          />

          <TextField
            fullWidth
            required
            name="phonenumber"
            label="Phone Number"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.phonenumber}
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

          <TextField
            fullWidth
            required
            name="confirmpwd"
            label="Confirm Password"
            type="password"
            variant="standard"
            sx={{ mt: 3 }}
            onChange={inputHandler}
            value={inputs.confirmpwd}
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
              "&:hover": {
                backgroundColor: "#a0522d",
              },
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

          <Typography sx={{ mt: 4, textAlign: "center", color: "#666" }}>
            Already registered?{" "}
            <Link
              to="/login"
              style={{
                color: "#F18966",
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              Login here
            </Link>
          </Typography>
        </Box>
      </Container>
    </div>
  );
};

export default Register;