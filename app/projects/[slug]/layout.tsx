import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projects } from "@/data";

type ProjectLayoutProps = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project tidak ditemukan",
    };
  }

  const description =
    project.fullDescription.length > 158
      ? `${project.fullDescription.slice(0, 155)}...`
      : project.fullDescription;

  return {
    title: `${project.title} - Portofolio Jasa Pembuatan Website`,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} - Portofolio Jasa Pembuatan Website`,
      description,
      url: `https://tiodev.id/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: `https://tiodev.id${project.img}`,
          alt: `Project ${project.title}`,
        },
      ],
    },
  };
}

export default function ProjectLayout({ children }: ProjectLayoutProps) {
  return children;
}
