import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import { Box, Typography, Button, CircularProgress, Chip, Stack } from "@mui/material";

function TarefaDetalhe() {
  const [tarefa, setTarefa] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => res.json())
      .then((data) => setTarefa(data))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <LayoutBase>
      <Box sx={{ p: 2, maxWidth: 600, width: "100%" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Typography variant="h5" sx={{ color: "white" }}>Detalhe da Tarefa</Typography>
          <Button variant="text" sx={{ color: "white" }} onClick={() => navigate("/tarefas")}>
            Voltar
          </Button>
        </Box>

        {loading ? (
          <CircularProgress sx={{ color: "white" }} />
        ) : (
          tarefa && (
            <Box sx={{ backgroundColor: "white", borderRadius: 2, p: 3 }}>
              <Stack spacing={2}>
                <Typography variant="caption" sx={{ color: "grey.600" }}>
                  ID da Tarefa: {tarefa.id} | Usuário: {tarefa.userId}
                </Typography>
                
                <Typography variant="h6" sx={{ textTransform: "capitalize", color: "grey.800", fontWeight: 600 }}>
                  {tarefa.title}
                </Typography>

                <Box>
                  <Chip
                    label={tarefa.completed ? "Concluída" : "Pendente"}
                    color={tarefa.completed ? "success" : "warning"}
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Stack>
            </Box>
          )
        )}
      </Box>
    </LayoutBase>
  );
}

export default TarefaDetalhe;