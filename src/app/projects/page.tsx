import type { Metadata } from "next";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "See UrbanBite's portfolio of events — weddings, corporate events, festivals, and more.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
