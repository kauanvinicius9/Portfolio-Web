import type { Projects } from "../types/projects";

const images = import.meta.glob<string>("../assets/projectsImages/*.webp", {
  eager: true,
  import: "default",
});

const getImage = (file: string): string => {
  const image = images[`../assets/projectsImages/${file}-image.webp`];
  if (!image) throw new Error(`Imagem não encontrada: ${file}-image.webp`);
  return image;
};

type ProjectRow = [
  name: Projects["title"],
  description: Projects["description"],
  link: Projects["link"],
  efficiency: Projects["efficiency"],
  file: string,
];

const rows: ProjectRow[] = [
  [
    "Reviva Velas",
    "Site de produtos artesanais",
    "https://github.com/kauanvinicius9/CandleShop",
    "Desenvolvido para alavancar vendas reais de produtos artesanais utilizando uma vitrine web responsiva e intuitiva. O site está em produção na Vercel indexado na Google Search Console.",
    "revivavelas",
  ],
  [
    "Stock",
    "Gerenciamento de estoque de ferramentas",
    "https://github.com/kauanvinicius9/Stock",
    "Desenvolvido para acompanhamento de estoque virtual de ferramentas, diminuindo a desorganização e a ausência de controle.",
    "stock",
  ],
  [
    "FlowStream Engine",
    "Motor automatizado de máquinas de estado",
    "https://github.com/kauanvinicius9/FlowStream-Engine",
    "Desenvolvido para diminuir o controle manual de fluxos complexos. O sistema guarda o modelo de um processo, como a aprovação de um reembolso, e controla por qual etapa cada pedido real está passando.",
    "flowstream-engine",
  ],
  [
    "Invex",
    "Simulação de investimentos e acompanhamento financeiro",
    "https://github.com/kauanvinicius9/Invex",
    "Desenvolvido para simulação real de investimentos com visualizações de dados através de dashboards, podendo melhorar sua organização financeira de forma eficiênte e simples. Seu investimento pode ser calculado com juros simples ou compostos.",
    "invex",
  ],
  [
    "Câmbio",
    "Conversão de moeda BRL",
    "https://github.com/kauanvinicius9/Cambio",
    "Desenvolvido para simulação real de conversão da moeda brasileira para moedas internacionais ajudando a calcular o valor de uma moeda estrangeira para BRL e quantos reais você precisa desenbolsar quando entra na conta spread da casa de câmbio e IOF. A aplicação possui tema claro e escuro e está em produção no GitHub Pages.",
    "cambio",
  ],
  [
    "Task Manager",
    "Organização de tarefas Kanban",
    "https://github.com/kauanvinicius9/Task-Manager",
    "Desenvolvido para organização de tarefas do dia a dia ou demandas de trabalho. Você pode acompanhar suas atividades separando em: 'A fazer', 'Pendente' e 'Concluído' com a ajuda de um dashboard.",
    "task-manager",
  ],
];

export const projects: Projects[] = rows.map((
  [title, description, link, efficiency, file], index) => ({
    id: index + 1,
    title,
    description,
    link,
    efficiency,
    image: getImage(file),
  }),
);
