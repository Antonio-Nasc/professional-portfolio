"use client"
/* eslint-disable react/no-unescaped-entities */

import { Box, Typography, Container, Grid, Chip, Paper } from "@mui/material"
import { motion } from "framer-motion"

export default function Skills() {

  const skillGroups = [
    { title: "Mobile", skills: ["React Native", "Expo", "Expo Router", "SQLite", "NativeWind"] },
    { title: "Frontend", skills: ["TypeScript", "JavaScript", "React.js", "Next.js", "Angular", "Tailwind CSS", "Material UI", "Ant Design", "HTML/CSS"] },
    { title: "Backend", skills: ["Java", "Spring Boot", "C#", "ASP.NET Core", "Node.js", "Fastify", "Keycloak"] },
    { title: "Data & State", skills: ["PostgreSQL", "SQL Server", "MySQL", "Prisma", "TanStack Query", "Zustand", "Zod"] },
    { title: "Quality & Tooling", skills: ["Docker", "GitHub Actions", "Jest", "Vitest", "Git", "Scrum"] },
    { title: "Soft Skills", skills: ["Problem Solving", "Communication", "Teamwork", "Time Management"] },
  ]

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        py: 12,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            variant="h6"
            color="primary"
            gutterBottom
          >
            MY EXPERTISE
          </Typography>
          <Typography
            component={motion.h2}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            variant="h3"
            gutterBottom
            sx={{ fontWeight: 700 }}
          >
            Skills & Technologies
          </Typography>
          <Typography
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 700, mx: "auto", mb: 6 }}
          >
            I've worked with a range of technologies across mobile, frontend and backend. Here's an
            overview of my technical skills and expertise.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {skillGroups.map((group, index) => (
            <Grid item xs={12} sm={6} md={4} key={group.title}>
              <Paper
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                elevation={2}
                sx={{ p: 3, height: "100%", borderRadius: 2 }}
              >
                <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                  {group.title}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {group.skills.map((skill) => (
                    <Chip key={skill} label={skill} />
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

