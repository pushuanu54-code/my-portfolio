import { Container, Typography, Grid, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";

function Education() {
  const educationData = [
    {
      title: "🎓Bachelor of Engineering – CSE(Data Science)",
      institution: "Acharya Institute of Technology",
      score:"8 CGPA",
    },
    {
      title: "PUC – PCMB",
      institution: "Kitturu Rani Chennamma PU College",
      score: "92.33%",
    },
    {
      title: "SSLC",
      institution: "Kitturu Rani Chennamma Residential School",
      score: "89.28%",
    },
  ];

  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Education
      </Typography>

      <Grid container spacing={4} sx={{ mt: 3 }}>
        {educationData.map((edu, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card sx={{ backgroundColor: "#1e293b",color:"white" }}>
                <CardContent>
                  <Typography variant="h6">
                    {edu.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {edu.institution}
                  </Typography>
                  {edu.score && (
                    <Typography sx={{ mt: 1 }}>
                      Score: {edu.score}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Education;
