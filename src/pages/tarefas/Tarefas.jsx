import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import { Box, Typography, Button, CircularProgress, Chip, Stack } from "@mui/material";

function Tarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=20") // Limitei a 20 para carregar mais rápido no exemplo
      .then((res) => res.json())
      .then((data) => setTarefas(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <LayoutBase>
      <Box sx={{ p: 2, maxWidth: 600, width: "100%" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" sx={{ color: "white" }}>Tarefas</Typography>
          <Button variant="text" sx={{ color: "white" }} onClick={() => navigate("/home")}>
            Voltar
          </Button>
        </Box>

        {loading ? (
          <CircularProgress sx={{ color: "white" }} />
        ) : (
          <Stack 
            spacing={1.5} 
            sx={{ maxHeight: "65vh", overflowY: "auto", pr: 1 }}
          >
            {tarefas.map((t) => (
              <Box
                key={t.id}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 2,
                  p: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Typography variant="body2" sx={{ color: "grey.600", minWidth: 30 }}>
                  #{t.id}
                </Typography>

                <Typography 
                  sx={{ flex: 1, textTransform: "capitalize", color: "grey.800", fontWeight: 500 }}
                >
                  {t.title}
                </Typography>

                <Box display="flex" alignItems="center" gap={1}>
                  <Chip 
                    label={t.completed ? "Concluída" : "Pendente"} 
                    color={t.completed ? "success" : "warning"} 
                    variant="outlined"
                    size="small" 
                  />
                  <Button size="small" onClick={() => navigate(`/tarefas/${t.id}`)}>
                    Ver
                  </Button>
                </Box>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    </LayoutBase>
  );
}

export default Tarefas;