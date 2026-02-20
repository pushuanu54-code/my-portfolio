import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";

function About() {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        py: 12,
        background: "linear-gradient(-45deg, #0f2027, #203a43, #2c5364, #1c1c2b)",
        backgroundSize: "400% 400%",
        animation: "gradientBG 12s ease infinite",

        "@keyframes gradientBG": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      }}
    >
      {/* Top Divider */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "80px",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
        }}
      />

      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              position: "relative",
              backdropFilter: "blur(15px)",
              background: "rgba(255,255,255,0.06)",
              borderRadius: 5,
              p: 5,
              color: "white",
              boxShadow: "0 15px 40px rgba(0,0,0,0.4)",

              /* Glowing Accent Border */
              border: "1px solid rgba(0, 255, 255, 0.4)",
              "&:before": {
                content: '""',
                position: "absolute",
                inset: 0,
                borderRadius: "20px",
                padding: "1px",
                background:
                  "linear-gradient(135deg, #00f5ff, #7f00ff, #00f5ff)",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                pointerEvents: "none",
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  mb: 3,
                  textAlign: "center",
                  letterSpacing: 1,
                }}
              >
                About Me
              </Typography>

              <Typography
                sx={{
                  lineHeight: 1.9,
                  color: "#e2e8f0",
                  fontSize: "1.05rem",
                  textAlign: "justify",
                }}
              >
                Enthusiastic Web Developer and Digital Marketing fresher with
                hands-on experience in developing responsive web applications
                using React.js, Node.js, Express.js, and SQLite, along with
                knowledge of SEO, content strategy, and campaign optimization.
                Strong understanding of frontend development, API integration,
                and website performance improvement. Seeking an opportunity to
                apply technical and marketing skills to build scalable and
                growth-oriented digital solutions.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      </Container>

      {/* Bottom Divider */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "80px",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
        }}
      />
    </Box>
  );
}

export default About;
