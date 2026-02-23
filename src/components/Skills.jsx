import { Container, Typography, Grid, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";

const skillsData = [
  {
    title: "Programming",
    content: "React, HTML, CSS, JavaScript,MongoDB,Python",
    
  },
  {
    title: "Digital Marketing Skills",
    content:
      "SEO (On-Page & Off-Page Optimization), Keyword Research & Website Optimization",
  },
  {
    title: "Database",
    content:
      "SQL (Joins, Aggregations, CTEs, Window Functions, Subqueries)",
  },
  {
    title: "Tools",
    content:
      "VS code ,npm,Google Search Console,Content Planning",
  },
  {
    title: "Visualization",
    content: "Dashboards, Reports, KPI Analysis",
  },
  {
    title: "Other Skills",
    content:
      "languages:Kannada,English and Telugu,  Problem-Solving, Intereted in Dancing and music",
  },
];

function Skills() {
  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h4" align="center" sx={{ mb: 6 }}>
        Skills
      </Typography>

      <Grid container spacing={4}>
        {skillsData.map((skill, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  backgroundColor: "#1e293b",
                  color: "white",
                  borderRadius: 2,
                  p: 2,
                  boxShadow: 3,
                  transition: "0.3s",
                  height: "100%",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ mb: 2 }}
                  >
                    {skill.title}
                  </Typography>

                  <Typography sx={{ lineHeight: 1.8 }}>
                    {skill.content}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Skills;
