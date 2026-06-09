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
} from "@mui/material";

function Cadastro() {
  const [user, setUser] = useState({ nome: "", email: "", senha: "" });
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function handleCadastro() {
    setLoading(true);
    try {
      await api.postUser(user);
      setSucesso(true);
      setMensagem("Cadastro realizado com sucesso! Redirecionando...");
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      setSucesso(false);
      setMensagem("Erro ao cadastrar. Verifique os dados.");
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
            Cadastro
          </Typography>

          {mensagem && (
            <Alert severity={sucesso ? "success" : "error"} sx={{ mb: 2 }}>
              {mensagem}
            </Alert>
          )}

          <TextField
            label="Nome"
            name="nome"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />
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
            onClick={handleCadastro}
            loading={loading}
          >
            Cadastrar
          </Button>

          <Typography variant="body2" textAlign="center" mt={2}>
            Já tem conta?{" "}
            <Link to="/" style={{ textDecoration: "none", color: "inherit", fontWeight: "bold" }}>
              Voltar ao Login
            </Link>
          </Typography>
        </Paper>
      </Box>
    </LayoutBase>
  );
}

export default Cadastro;