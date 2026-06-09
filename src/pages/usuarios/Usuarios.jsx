import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import { Box, Typography, Button, CircularProgress, Stack } from "@mui/material";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <LayoutBase>
      <Box sx={{ p: 2, maxWidth: 600, width: "100%" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" sx={{ color: "white" }}>Usuários</Typography>
          <Button variant="text" sx={{ color: "white" }} onClick={() => navigate("/home")}>Voltar</Button>
        </Box>
        {loading ? <CircularProgress sx={{ color: "white" }} /> : (
          <Stack spacing={1.5} sx={{ maxHeight: "65vh", overflowY: "auto", pr: 1 }}>
            {usuarios.map((u) => (
              <Box key={u.id} sx={{ backgroundColor: "white", borderRadius: 2, p: 2 }}>
                <Typography sx={{ color: "grey.800", fontWeight: 600 }}>{u.name}</Typography>
                <Typography variant="body2" sx={{ color: "grey.600" }}>{u.email}</Typography>
                <Typography variant="body2" sx={{ color: "grey.600" }}>{u.phone}</Typography>
                <Typography variant="body2" sx={{ color: "grey.600" }}>{u.address.city}</Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    </LayoutBase>
  );
}

export default Usuarios;