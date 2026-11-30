import type { Stacks } from "../types/stacks";

const images = import.meta.glob<string>("../assets/stacksImages/*.svg", {
  eager: true,
  import: "default"
});

const getImage = (file: string): string => {
  const image = images[`../assets/stacksImages/${file}-image.svg`];
  if (!image) throw new Error(`Imagem não encontrada: ${file}-image.svg`);
  return image;
};

type StackRow = [
  name: Stacks["name"], 
  category: Stacks["category"],
  file: string
];

const rows: StackRow[] = [
  ["Spring-Boot", "Backend", "springboot"],
  ["MongoDB", "Dados", "mongodb"],
  ["VueJS", "Frontend", "vuejs"],
  ["NextJS", "Frontend", "nextjs"],
  ["NuxtJS", "Frontend", "nuxtjs"],
  ["PostgreSQL", "Dados", "postgresql"],
  ["HTML", "Frontend", "html"],
  ["CSS", "Frontend", "css"],
  ["Java", "Backend", "java"],
  ["ReactJS", "Frontend", "reactjs"],
  ["FastAPI", "Backend", "fastapi"],
  ["Python", "Backend", "python"],
  ["TypeScript", "Frontend", "typescript"],
  ["Django", "Backend", "django"],
  ["Docker", "Infraestrutura", "docker"],
  ["Bootstrap", "Frontend", "bootstrap"],
  ["JavaScript", "Frontend", "javascript"],
  ["Angular", "Frontend", "angular"],
  ["SCSS / SASS", "Frontend", "sass-scss"],
  ["TailwindCSS", "Frontend", "tailwind-css"],
  ["SQLServer", "Dados", "sqlserver"],
  ["MySQL", "Dados", "mysql"],
  ["Postman", "Testes de API", "postman"],
  ["Canva", "Design", "canva"],
  ["Figma", "Design", "figma"],
  ["Docusaurus", "SSG", "docusaurus"],
  ["Git", "Versionamento", "git"],
  ["GitHub", "Versionamento", "github"]
];

export const stacks: Stacks[] = rows.map(([name, category, file], index) => ({
  id: index + 1,
  name,
  category,
  image: getImage(file),
}));
