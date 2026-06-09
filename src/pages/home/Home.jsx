import { useNavigate } from "react-router-dom";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import { Box, Button, Typography } from "@mui/material";

function Home() {
  const navigate = useNavigate();

  function handleSair() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <LayoutBase>
      <Box sx={{ textAlign: "center", color: "white" }}>
        <Typography variant="h4" fontWeight="bold" mb={4}>Bem-vindo ao TaskHub!</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 300, margin: "0 auto" }}>
          <Button variant="contained" onClick={() => navigate("/posts")}>Posts</Button>
          <Button variant="contained" onClick={() => navigate("/usuarios")}>Usuários</Button>
          <Button variant="contained" onClick={() => navigate("/tarefas")}>Tarefas</Button>
          <Button variant="outlined" color="error" onClick={handleSair}>Sair</Button>
        </Box>
      </Box>
    </LayoutBase>
  );
}

export default Home;