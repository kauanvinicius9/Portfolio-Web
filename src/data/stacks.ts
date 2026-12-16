import type { Stacks } from "../types/stacks";

const images = import.meta.glob<string>("../assets/stacksImages/**/*.svg", {
  eager: true,
  import: "default",
});

type StackFolder = "frontend-design" | "dataAnalysis" | "office" | "organization";

const getImage = (folder: StackFolder,file: string): string => {
  const path = `../assets/stacksImages/${folder}/${file}-image.svg`;
  const image = images[path];

  if (!image) throw new Error(
    `Imagem não encontrada: ${path}`
  );
  return image;
};

type StackRow = [
  name: Stacks["name"],
  category: Stacks["category"],
  folder: StackFolder,
  file: string,
];

const rows: StackRow[] = [
  [
    "Vue", 
    "Frontend", 
    "frontend-design",
    "vuejs"
  ],
  [
    "Next", 
    "Frontend",
    "frontend-design",
    "nextjs"
  ],
  [
    "Power Point", 
    "Microsoft Office",
    "office",
    "powerpoint"
  ],
  [
    "PostgreSQL", 
    "Dados", 
    "dataAnalysis",
    "postgresql"
  ],
  [
    "HTML", 
    "Frontend",
    "frontend-design", 
    "html"
  ],
  [
    "CSS", 
    "Frontend",
    "frontend-design",
    "css"
  ],
  [
    "React", 
    "Frontend",
    "frontend-design",
    "reactjs"
  ],
  [
    "TypeScript", 
    "Frontend",
    "frontend-design",
    "typescript"
  ],
  [
    "JavaScript",
     "Frontend",
     "frontend-design",
     "javascript"
  ],
  [
    "Angular", 
    "Frontend",
    "frontend-design",
    "angular"
  ],
  [
    "SCSS / SASS", 
    "Frontend",
    "frontend-design",
    "sass-scss"
  ],
  [
    "TailwindCSS", 
    "Frontend",
    "frontend-design",
    "tailwind-css"
  ],
  [
    "SQLServer", 
    "Dados", 
    "dataAnalysis",
    "sqlserver"
  ],
  [
    "MySQL", 
    "Dados", 
    "dataAnalysis",
    "mysql"
  ],
  [
    "Canva",
    "Design",
    "frontend-design",
    "canva"
  ],
  [
    "Figma", 
    "Design",
    "frontend-design",
    "figma"
  ],
  [
    "Docusaurus", 
    "Organização", 
    "organization",
    "docusaurus"
  ],
  [
    "Git", 
    "Organização",
    "organization",
    "git"
  ],
  [
    "KNIME", 
    "Dados",
    "dataAnalysis",
    "knime"
  ],
  [
    "GitHub", 
    "Organização",
    "organization",
    "github"
  ],
  [
    "Trello", 
    "Organização",
    "organization",
    "trello"
  ],
  [
    "Jira", 
    "Organização",
    "organization",
    "jira"
  ],
  [
    "Excel", 
    "Microsoft Office",
    "office",
    "excel"
  ],
  [
    "n8n", 
    "Dados",
    "dataAnalysis",
    "n8n"
  ],
  [
    "Outlook", 
    "Microsoft Office",
    "office",
    "outlook"
  ],
  [
    "Power Automate", 
    "Microsoft Office",
    "office",
    "power-automate"
  ],
  [
    "Power BI", 
    "Microsoft Office",
    "office",
    "power-bi"
  ],
  [
    "Word", 
    "Microsoft Office",
    "office",
    "word"
  ],
];

export const stacks: Stacks[] = rows.map((
  [name, category, folder, file], index) => ({
    id: index + 1,
    name,
    category,
    image: getImage(folder, file),
  })
);
