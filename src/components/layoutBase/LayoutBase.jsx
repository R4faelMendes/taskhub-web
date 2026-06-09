// ====== COMPONENTS/LAYOUTBASE/LAYOUTBASE.JSX ======
import { Box } from "@mui/material";
import Navbar from "../navbar/Navbar";

function LayoutBase({ children }) {
  return (
    <Box 
      sx={{ 
        minHeight: "100vh", 
        backgroundColor: "grey.950", 
        color: "white",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <Navbar />
      <Box 
        component="main"
        sx={{ 
          flex: 1,
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          p: 2 
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default LayoutBase;