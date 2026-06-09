import { Box } from "@mui/material";

function LayoutBase({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "5px 0",
        transition: "0.3s ease",
      }}
    >
      <Box
        sx={{
          width: "90%",
          minHeight: "85vh",
          backgroundColor: "black",
          borderRadius: "20px",
          padding: "10px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          transition: "all 0.3s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default LayoutBase;