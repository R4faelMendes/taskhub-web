import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: "grey.900", mb: 3 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ cursor: "pointer", color: "white", fontWeight: "bold" }}
          onClick={() => navigate("/home")}
        >
          MeuApp
        </Typography>

        <Box display="flex" gap={1}>
          <Button sx={{ color: "white" }} onClick={() => navigate("/tarefas")}>
            Tarefas
          </Button>
          <Button sx={{ color: "white" }} onClick={() => navigate("/usuarios")}>
            Usuários
          </Button>
          <Button sx={{ color: "white" }} onClick={() => navigate("/posts")}>
            Posts
          </Button>

        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;