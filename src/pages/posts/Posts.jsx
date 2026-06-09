import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LayoutBase from "../../components/layoutBase/LayoutBase";
import { Box, Typography, Button, CircularProgress, TextField, Stack } from "@mui/material";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(-10));
      })
      .finally(() => setLoading(false));
  }, []);

  const filtrados = posts.filter((p) =>
    p.title.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <LayoutBase>
      <Box sx={{ p: 2, maxWidth: 600, width: "100%" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" sx={{ color: "white" }}>Posts</Typography>
          <Button variant="text" sx={{ color: "white" }} onClick={() => navigate("/home")}>Voltar</Button>
        </Box>
        <TextField
          placeholder="Buscar por título..."
          fullWidth
          size="small"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          sx={{ 
            mb: 2.5, 
            backgroundColor: "white", 
            borderRadius: 1,
            "& .MuiOutlinedInput-root": { color: "grey.800" }
          }}
        />
        {loading ? <CircularProgress sx={{ color: "white" }} /> : (
          <Stack spacing={1.5} sx={{ maxHeight: "60vh", overflowY: "auto", pr: 1 }}>
            {filtrados.map((p) => (
              <Box key={p.id} sx={{ backgroundColor: "white", borderRadius: 2, p: 2 }}>
                <Typography sx={{ textTransform: "capitalize", color: "grey.800", fontWeight: 600, mb: 0.5 }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "grey.600" }}>{p.body}</Typography>
              </Box>
            ))}
            {filtrados.length === 0 && (
              <Typography sx={{ color: "white" }}>Nenhum post encontrado.</Typography>
            )}
          </Stack>
        )}
      </Box>
    </LayoutBase>
  );
}

export default Posts;