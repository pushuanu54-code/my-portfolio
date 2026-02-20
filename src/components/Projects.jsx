import React from "react";
import { Container, Typography, Grid, Card, CardContent, Box } from "@mui/material";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Survival Prediction of Heart Transplantation Patients",
    description:
      "Built and compared multiple classification models including Logistic Regression, Random Forest, and SVM to predict survival outcomes, implementing data cleaning, feature engineering, and performance evaluation using accuracy and confusion matrix metrics.",
  },
  {
    title: "Marine Sound Analysis",
    description:
      "Developed an IoT-enabled deep learning system for intelligent marine sound analysis using Mel-spectrogram feature extraction and ResNet50, achieving 90% accuracy in real-time marine species classification, deployed on Raspberry Pi with Flask web interface.",
  },
  {
    title: "Ecoconscious E-commerce",
    description:
      "Developed an Eco-Conscious E-Commerce Web Application using React, Express.js, and SQLite that promotes sustainable purchasing decisions. Implemented a carbon footprint evaluation system to classify products as eco-friendly or non-eco-friendly and provided intelligent eco-alternative suggestions (e.g., plastic vs bamboo products). Designed a responsive, professional UI with sustainability-focused UX to enhance environmental awareness and user engagement.",
  },
];

function Projects() {
  return (
    <Box
      sx={{
        py: 10,
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Heading */}
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          sx={{
            mb: 8,
            color: "white",
            letterSpacing: 1,
          }}
        >
          My Projects
        </Typography>

        {/* 3 Column Layout */}
        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    background: "linear-gradient(145deg, #1e293b, #0f172a)",
                    color: "white",
                    borderRadius: 4,
                    p: 4,
                    height: "100%",
                    border: "1px solid rgba(0, 229, 255, 0.2)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                    transition: "all 0.4s ease",
                    "&:hover": {
                      transform: "translateY(-12px)",
                      boxShadow: "0 20px 40px rgba(0, 229, 255, 0.3)",
                      border: "1px solid rgba(0, 229, 255, 0.5)",
                    },
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{ mb: 2 }}
                    >
                      {project.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#cbd5e1",
                        lineHeight: 1.8,
                      }}
                    >
                      {project.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Projects;
