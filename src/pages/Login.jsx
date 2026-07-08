import { Button, Container, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ mt: 5, mb: 3 }}>
        Net Banking Login
      </Typography>

      <TextField
        fullWidth
        label="Username"
        margin="normal"
      />

      <TextField
        fullWidth
        type="password"
        label="Password"
        margin="normal"
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleLogin}
      >
        Login
      </Button>
    </Container>
  );
}

export default Login;