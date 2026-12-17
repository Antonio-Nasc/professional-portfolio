"use client";
/* eslint-disable react/no-unescaped-entities */

import { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import { GitHub, Language, Close } from "@mui/icons-material";
import pulseFx from "../asset/image/pulse-fx.webp";
import fieldOps from "../asset/image/fieldops-manager.webp";
import finance from "../asset/image/personal-finance-manager.webp";
import beauty from "../asset/image/beauty-booking-app.webp";
import health from "../asset/image/health-tracker.webp";
import retro from "../asset/image/retro-space-command-console.webp";
import Image, { StaticImageData } from "next/image";

interface Project {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  mobile?: boolean;
  tags: string[];
  demoLink?: string;
  githubLink: string;
  fullDescription: string;
}
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Pulse FX",
      description:
        "Full stack dashboard for exchange rates and macroeconomic indicators from official sources.",
      image: pulseFx,
      tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "Docker"],
      githubLink: "https://github.com/Antonio-Nasc/pulse-fx",
      fullDescription:
        "Full stack MVP that collects data from the Central Bank of Brazil and FRED, stores it in PostgreSQL and presents a dashboard with history and favorites. It includes periodic synchronization, automated tests, a CI pipeline and a complete Docker Compose environment.",
    },
    {
      id: 2,
      title: "FieldOps Manager",
      description:
        "Offline-first mobile app for managing field collections.",
      image: fieldOps,
      mobile: true,
      tags: ["React Native", "Expo", "SQLite", "TanStack Query", "Zustand", "Zod"],
      githubLink: "https://github.com/Antonio-Nasc/fieldops-manager",
      fullDescription:
        "Offline-first mobile app for field teams. Collections are saved locally in SQLite and, when there is no connection, updates go to a synchronization queue that is flushed once the network returns. The remote API is mocked.",
    },
    {
      id: 3,
      title: "Personal Finance Manager",
      description:
        "Mobile app to track income, expenses and balance over time.",
      image: finance,
      mobile: true,
      tags: ["React Native", "Expo", "SQLite", "Zustand", "TanStack Query", "Jest"],
      githubLink: "https://github.com/Antonio-Nasc/personal-finance-manager",
      fullDescription:
        "Personal finance app with transaction and category management, filters by period and category, and a balance evolution chart. Data is stored on the device with SQLite and the code follows Feature-Sliced Design.",
    },
    {
      id: 4,
      title: "Beauty Booking",
      description:
        "Appointment scheduling for beauty professionals, with a dashboard and filters.",
      image: beauty,
      tags: ["Angular", "TypeScript", "RxJS", "Angular Material", "IndexedDB"],
      demoLink: "https://beauty-booking-app-one.vercel.app",
      githubLink: "https://github.com/Antonio-Nasc/beauty-booking-app",
      fullDescription:
        "Angular application for booking manicure, pedicure and eyebrow appointments. It offers full booking management, a dashboard with weekly occupancy, filters, dark mode and local persistence with IndexedDB.",
    },
    {
      id: 5,
      title: "Health Tracker",
      description:
        "Fitness activity tracker with weekly and monthly progress charts.",
      image: health,
      tags: ["Next.js", "TypeScript", "Zustand", "TanStack Query", "Tailwind CSS", "Jest"],
      githubLink: "https://github.com/Antonio-Nasc/health-tracker",
      fullDescription:
        "Activity tracker where you record workouts and follow calories, time and distance, with filters by date and category, weekly and monthly charts, dark mode and local persistence with IndexedDB.",
    },
    {
      id: 6,
      title: "Retro Space Command Console",
      description:
        "Interactive 1980s-style space console with simulations and generated sound.",
      image: retro,
      tags: ["Next.js", "TypeScript", "Canvas", "Web Audio API"],
      demoLink: "https://retro-space-command-console.vercel.app",
      githubLink: "https://github.com/Antonio-Nasc/retroSpaceCommandConsole",
      fullDescription:
        "Interactive console with an exoplanet simulator based on Kepler's third law, a real-time solar telemetry chart drawn on Canvas, a launch sequencer and sound effects synthesized in the browser with the Web Audio API.",
    },
  ];

  const handleOpenDetails = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetails = () => {
    setSelectedProject(null);
  };

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: 12,
        bgcolor: "grey.50",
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
            MY WORK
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
            Recent Projects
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
            Here are some of the projects I've worked on recently. Each project
            showcases different skills and technologies.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid item xs={12} sm={6} md={6} key={project.id}>
              <Card
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 2,
                  overflow: "hidden",
                  boxShadow: 2,
                  transition:
                    "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 8,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: 280,
                    bgcolor: "grey.200",
                  }}
                >
                  <Image
                    fill
                    sizes="(max-width: 600px) 100vw, 600px"
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    style={{
                      objectFit: "cover",
                      objectPosition: "top",
                      padding: project.mobile ? "20px 24% 0" : 0,
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{ fontWeight: 600 }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {project.description}
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}
                  >
                    {project.tags.map((tag, i) => (
                      <Chip key={i} label={tag} size="small" />
                    ))}
                  </Box>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    size="small"
                    onClick={() => handleOpenDetails(project)}
                  >
                    Learn More
                  </Button>
                  <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
                    <IconButton
                      size="small"
                      href={project.githubLink}
                      target="_blank"
                      aria-label="GitHub repository"
                    >
                      <GitHub fontSize="small" />
                    </IconButton>
                    {project.demoLink && (
                      <IconButton
                        size="small"
                        href={project.demoLink}
                        target="_blank"
                        aria-label="Live demo"
                      >
                        <Language fontSize="small" />
                      </IconButton>
                    )}
                  </Box>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Dialog
          open={Boolean(selectedProject)}
          onClose={handleCloseDetails}
          maxWidth="md"
          fullWidth
        >
          {selectedProject && (
            <>
              <DialogTitle sx={{ pr: 6 }}>
                {selectedProject.title}
                <IconButton
                  aria-label="close"
                  onClick={handleCloseDetails}
                  sx={{
                    position: "absolute",
                    right: 8,
                    top: 8,
                  }}
                >
                  <Close />
                </IconButton>
              </DialogTitle>
              <DialogContent dividers>
                <Image
                  src={selectedProject.image}
                  alt={`${selectedProject.title} screenshot`}
                  sizes="(max-width: 900px) 100vw, 850px"
                  style={{
                    display: "block",
                    width: selectedProject.mobile ? "auto" : "100%",
                    maxWidth: "100%",
                    height: selectedProject.mobile ? 480 : "auto",
                    margin: "0 auto 24px",
                    borderRadius: 8,
                  }}
                />
                <Typography variant="body1" paragraph>
                  {selectedProject.fullDescription}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Technologies Used:
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedProject.tags.map((tag, i) => (
                      <Chip key={i} label={tag} />
                    ))}
                  </Box>
                </Box>
              </DialogContent>
              <DialogActions>
                <Button
                  href={selectedProject.githubLink}
                  target="_blank"
                  startIcon={<GitHub />}
                >
                  GitHub
                </Button>
                {selectedProject.demoLink && (
                  <Button
                    href={selectedProject.demoLink}
                    target="_blank"
                    variant="contained"
                    startIcon={<Language />}
                  >
                    Live Demo
                  </Button>
                )}
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
}
