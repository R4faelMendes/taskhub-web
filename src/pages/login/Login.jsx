import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  Paper,
  Container
} from "@mui/material";

function Login() {
  const [user, setUser] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function handleLogin() {
    setLoading(true);
    try {
      const response = await api.postLogin(user);
      localStorage.setItem("token", response.data.token);
      navigate("/home");
    } catch (error) {
      setErro("E-mail ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <LayoutBase>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 400 }}>
          <Typography variant="h5" fontWeight="bold" mb={3} textAlign="center">
            Login
          </Typography>

          {erro && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {erro}
            </Alert>
          )}

          <TextField
            label="E-mail"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />
          <TextField
            label="Senha"
            name="senha"
            type="password"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleLogin}
            loading={loading}
          >
            Entrar
          </Button>

          <Typography variant="body2" textAlign="center" mt={2}>
            Não tem conta?{" "}
            <Link to="/cadastro" style={{ textDecoration: "none", color: "inherit", fontWeight: "bold" }}>
              Cadastre-se
            </Link>
          </Typography>
        </Paper>
      </Box>
    </LayoutBase>
  );
}

export default Login;