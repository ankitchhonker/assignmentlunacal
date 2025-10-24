import React, { useState } from "react";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import Grid3x2Icon from "./gridIcon";
import { Box, Tabs, IconButton, Tab, Typography, Paper } from "@mui/material";

const tabData = {
  "About Me": `Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
  working at this awesome company for 3 years now.
  I was born and raised in Albany`,
  Experiences: `I’ve worked with over 200 clients, helping them build stronger
  CRM workflows and sales funnels. I love automating processes and simplifying
  client management.`,
  Recommended: `Dave is one of the best sales reps we’ve worked with. His
  communication and client understanding are top-notch!`,
};

export default function TabsSection() {
  const [value, setValue] = useState("About Me");

  return (
    <Paper
      elevation={8}
      sx={{
        borderRadius: 4,
        background: "#353C44",
        color: "white",
        backdropFilter: "blur(10px)",
        p: { xs: 2, sm: 3 },
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
       
      <Box
        sx={{
          position: { xs: "static", sm: "absolute" }, 
          left: 8,
          top: 20,
          bottom: 20,
          display: "flex",
          flexDirection: { xs: "row", sm: "column" }, 
          justifyContent: { xs: "flex-start", sm: "space-between" },
          alignItems: "center",
          gap: { xs: 1, sm: 0 },
          mb: { xs: 2, sm: 0 },
        }}
      >
        <IconButton
          sx={{
            color: "white",
            opacity: 0.5,
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.2)" },
          }}
        >
          <HelpOutlineIcon sx={{ fontSize: 20, opacity: 0.6 }} />
        </IconButton>

        <Grid3x2Icon
  sx={{
    fontSize: 20,
    color: "white",
    opacity: 0.5,
  }}
/>


      </Box>

       
      <Tabs
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        textColor="inherit"
        indicatorColor="none"
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        sx={{
          mb: 2,
          ml: { xs: 0, sm: "60px" },  
          "& .MuiTabs-scrollButtons": {
            color: "white",
            opacity: 0.6,
          },
        }}
      >
        {Object.keys(tabData).map((tab) => (
          <Tab
            key={tab}
            value={tab}
            label={tab}
            sx={{
              color: "#fff",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "12px",
              mx: 0.5,
              "&.Mui-selected": {
                backgroundColor: "black",
              },
            }}
          />
        ))}
      </Tabs>

       
      <Typography
        sx={{
          opacity: 0.7,
          lineHeight: 1.8,
          fontSize: { xs: "0.85rem", sm: "1rem" },
          ml: { xs: 0, sm: "60px" },  
        }}
      >
        {tabData[value]}
      </Typography>
    </Paper>
  );
}
