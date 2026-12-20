export const user = {
  name: "Emanoel",
  initial: "E",
};

export const dashboardSummary = {
  monthlyCost: "R$ 593,31",
  activeSubscriptions: 14,
};

export const subscriptions = [
  {
    id: "chatgpt",
    logo: "/images/chatgpt.png",
    name: "ChatGPT Plus",
    price: "124.00",
    priceLabel: "R$ 124,00",
  },
  { id: "figma", logo: "/images/figma.png", name: "Figma", price: "116.32", priceLabel: "R$ 116,32" },
  { id: "ifood", logo: "/images/ifood.png", name: "iFood", price: "39.99", priceLabel: "R$ 39,99" },
  {
    id: "copilot",
    logo: "/images/copilot.png",
    name: "GitHub Copilot",
    price: "65.00",
    priceLabel: "R$ 65,00",
  },
  { id: "demo-1", name: "CinePlay", price: "29.90", priceLabel: "R$ 29,90" },
  { id: "demo-2", name: "Som Livre Plus", price: "19.90", priceLabel: "R$ 19,90" },
  { id: "demo-3", name: "Nuvem Digital", price: "12.90", priceLabel: "R$ 12,90" },
  { id: "demo-4", name: "Clube do Livro", price: "35.90", priceLabel: "R$ 35,90" },
  { id: "demo-5", name: "FitAgora", price: "49.90", priceLabel: "R$ 49,90" },
  { id: "demo-6", name: "Foto Studio", price: "24.90", priceLabel: "R$ 24,90" },
  { id: "demo-7", name: "Mundo Kids", price: "15.90", priceLabel: "R$ 15,90" },
  { id: "demo-8", name: "Notas Pro", price: "9.90", priceLabel: "R$ 9,90" },
  { id: "demo-9", name: "Aprenda Mais", price: "39.90", priceLabel: "R$ 39,90" },
  { id: "demo-10", name: "Podcast Club", price: "8.90", priceLabel: "R$ 8,90" },
].map((item) => ({
  ...item,
  plan: "Mensal",
  due: "2027-01-22",
  dueLabel: "22/01/27",
  active: true,
}));
