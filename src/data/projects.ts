import type { Projects } from "../types/projects";
import projectsData from "./json/projects.json";

const images = import.meta.glob<string>("../assets/projectsImages/*.webp", {
  eager: true,
  import: "default",
});

// Varredura de imagens
const getImage = (file: string): string => {
  const image = images[`../assets/projectsImages/${file}-image.webp`];

  if (!image) throw new Error(
    `Imagem não encontrada: ${file}-image.webp`
  );
  return image;
};

export const projects: Projects[] = projectsData.map((project, index) => ({
    id: index + 1,
    name: project.name,
    description: project.description,
    tag: project.tag,
    online: project.online,
    urlRepository: project.urlRepository,
    urlLive: project.urlLive,
    efficiency: project.efficiency,
    image: getImage(
      project.file
    ),
  })
);
