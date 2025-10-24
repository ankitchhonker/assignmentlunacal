import React, { useState, useRef } from "react";
import Grid3x2Icon from "./gridIcon";
import {
  Box,
  Paper,
  Button,
  IconButton,
  Card,
  CardMedia,
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import AddIcon from "@mui/icons-material/Add";

export default function GallerySection() {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?fm=jpg&w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fm=jpg&w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?fm=jpg&w=400&h=400&fit=crop",
  ]);

  const scrollRef = useRef(null);

  const addLocalImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages([...images, imageUrl]);
    }
  };

  const scrollLeft = () => scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () => scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });

  return (
    <Paper
      elevation={8}
      sx={{
        borderRadius: 4,
        background: "#353C44",
        backdropFilter: "blur(10px)",
        color: "white",
        px: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 3 },
        pb: { xs: 2, sm: 3 },
        overflow: "hidden",
        position: "relative",
        display: "flex",
        width: "100%",
      }}
    >
       
      <Box
        sx={{
          position: "absolute",
          left: 8,
          top: 20,
          bottom: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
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

        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
          }}
        ><Grid3x2Icon
          sx={{
            fontSize: 20,
            color: "white",
            opacity: 0.5,
          }}
        />
          
        </Box>
      </Box>

       
      <Box sx={{ flexGrow: 1, ml: { xs: "0px", sm: "40px" } }}>
        {}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          sx={{ mb: 3, gap: 2 }}
        >
          <Button
            variant="text"
            sx={{
              fontWeight: 600,
              backgroundColor: "black",
              px: 3,
              py: 1,
              borderRadius: "12px",
              color: "white",
              "&:hover": { backgroundColor: "black" },
              minWidth: "auto",
            }}
          >
            Gallery
          </Button>

          <Box display="flex" alignItems="center" gap={1}>
            <Button
              variant="contained"
              component="label"
              startIcon={<AddIcon />}
              sx={{
                borderRadius: "20px",
                backgroundColor: "#2e2e2e",
                color: "white",
                opacity: 0.8,
                "&:hover": { backgroundColor: "#3b3b3b" },
                textTransform: "none",
                boxShadow: "none",
              }}
            >
              Add Image
              <input type="file" hidden accept="image/*" onChange={addLocalImage} />
            </Button>

            <IconButton
              onClick={scrollLeft}
              sx={{
                color: "#fff",
                opacity: 0.8,
                backgroundColor: "rgba(255,255,255,0.1)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
              }}
            >
              ←
            </IconButton>

            <IconButton
              onClick={scrollRight}
              sx={{
                color: "#fff",
                opacity: 0.8,
                backgroundColor: "rgba(255,255,255,0.1)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
              }}
            >
              →
            </IconButton>
          </Box>
        </Box>

         
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            scrollBehavior: "smooth",
            "&::-webkit-scrollbar": { display: "none" },
            pb: 1,
          }}
        >
{images.map((url, index) => (
  <Card
    key={index}
    sx={{
      minWidth: { xs: 140, sm: 180, md: 200 },
      borderRadius: "20px",
      overflow: "hidden",
      flexShrink: 0,
      background: "transparent",
      cursor: "pointer",
    }}
  >
    <CardMedia
      component="img"
      image={url}
      alt={`Gallery image ${index + 1}`}
      sx={{
        width: "100%",
        height: { xs: 140, sm: 180, md: 200 },
        objectFit: "cover",
        filter: "grayscale(100%)",
        transition: "transform 0.3s ease, filter 0.4s ease",
        transformOrigin: "top left", // pivot from top-left
        "&:hover": {
          filter: "grayscale(0%)",
          transform: "scale(1.05) rotate(-5deg)", // tilt to left
        },
      }}
    />
  </Card>
))}




        </Box>
      </Box>
    </Paper>
  );
}
