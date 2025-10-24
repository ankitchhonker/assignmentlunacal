import React from "react";
import { Box } from "@mui/material";
import "./App.css";
import TabsSection from "./components/TabsSection";
import GallerySection from "./components/GallerySection";

function App() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100vw",
        height: "100vh",
        backgroundColor: "#0f0f0f",
        color: "#fff",
      }}
    >
      {/* Left half (decorative divider) */}
      <Box
        sx={{
          flex: 1,
          borderRight: { md: "1px solid #222", xs: "none" },
          display: { xs: "none", md: "block" },
        }}
      />

      {/* Right content area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: { xs: 2, sm: 3 },
          p: { xs: 2, sm: 3, md: 4 },
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Make children take equal height */}
        <Box sx={{ flex: 1, width: "100%" }}>
          <TabsSection />
        </Box>
        <Box sx={{ flex: 1, width: "100%" }}>
          <GallerySection />
        </Box>
      </Box>
    </Box>
  );
}

export default App;
