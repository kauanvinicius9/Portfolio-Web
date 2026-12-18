import type { Stacks } from "../types/stacks";
import stacksData from "./json/stacks.json";

const images = import.meta.glob<string>("../assets/stacksImages/**/*.svg", {
  eager: true,
  import: "default",
});

type StackFolder = "frontend-design" | "dataAnalysis" | "office" | "organization";

// Varredura de imagens
const getImage = (folder: StackFolder,file: string): string => {
  const path = `../assets/stacksImages/${folder}/${file}-image.svg`;
  const image = images[path];

  if (!image) throw new Error(
    `Imagem não encontrada: ${path}`
  );
  return image;
};

export const stacks: Stacks[] = stacksData.map((stack, index) => ({
    id: index + 1,
    name: stack.name,
    description: stack.description,
    category: stack.category,
    image: getImage(
      stack.category as StackFolder, stack.image
    ),
  })
);
