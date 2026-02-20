import { Container, Card, CardContent, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";

function Hero() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url("https://images.unsplash.com/photo-1518770660439-4636190af475")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Dark Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.7)",
        }}
      />

      <Container sx={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Card
            sx={{
              backdropFilter: "blur(12px)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 4,
              textAlign: "center",
              py: 6,
              color: "white",
            }}
          >
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                Hi I'M PUSHPA K T
              </Typography>

              <Typography variant="h6" sx={{ mt: 2 }}>
                Web Developer and Digital Marketing Executive
              </Typography>

              <Button
                variant="contained"
                sx={{
                  mt: 4,
                  backgroundColor: "#00e5ff",
                  "&:hover": { backgroundColor: "#00bcd4" },
                }}
                href="/resume.pdf"
                download
              >
                Download Resume
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
}

export default Hero;
