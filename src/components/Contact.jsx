import React from "react";
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";

function Contact() {
  return (
    <Box
      sx={{
        py: 12,
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              backdropFilter: "blur(15px)",
              background: "rgba(255,255,255,0.05)",
              borderRadius: 4,
              p: 4,
              color: "white",
              textAlign: "center",
              boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
              border: "1px solid rgba(0, 229, 255, 0.3)",
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
                sx={{
                  background:
                    "linear-gradient(90deg, #00e5ff, #00bcd4, #00e5ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Get In Touch
              </Typography>

              <Divider
                sx={{
                  my: 3,
                  background: "rgba(255,255,255,0.2)",
                }}
              />

              <Box sx={{ mt: 2 }}>
                <Typography sx={{ mb: 2, fontSize: "1.1rem" }}>
                  📞 <strong>9663306728</strong>
                </Typography>

                <Typography sx={{ mb: 2, fontSize: "1.1rem" }}>
                  📧 <strong>pushuanu54@gmail.com</strong>
                </Typography>

                <Typography sx={{ fontSize: "1.1rem" }}>
                  📍 <strong>Veerasandra, Electronic City</strong>
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
}

export default Contact;
