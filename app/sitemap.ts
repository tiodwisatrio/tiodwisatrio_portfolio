import { MetadataRoute } from "next";
import { projects } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tiodev.id";
  const lastModified = new Date();

  const pages = [
    { route: "", priority: 1, changeFrequency: "weekly" as const },
    { route: "/services", priority: 0.95, changeFrequency: "monthly" as const },
    { route: "/projects", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { route: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  const projectPages = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...projectPages];
}
