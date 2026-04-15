import { MenuItem, Differential } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'X-BiteHouse Brutal',
    description: 'Duas carnes de 180g, bacon crocante, cheddar duplo, cebola roxa e o molho secreto da BiteHouse.',
    price: 42.90,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAYX-MBwmUPptO5hkjZ6Z5ZZuGTQPVn5OP6wUlRvHQruZOfVS8oQgb3TxanUrrRdYEwIjPtJ44t7UHRMWhIsIFGKiTXYtjPIwt7k6IRHMTW5zYpUXL63KyT1e12qyDudXsaBI0tK0z1auArsk-S3Ii8tugfkWr7Md1uVJvBJlRBXPzWbDa17KJtIzul_SEXkKaEPCV8E0vTKEuCFF3Dl8rJBoNZ1h0t-eovZa3PLrUOB7kytDRXfRkMTnMqNmVM9sOLAras8njwTY',
  },
  {
    id: '2',
    name: 'Combo Família',
    description: '3 Burger Clássicos + 1 Batata Gigante + Refri 2L. Ideal para dividir a agressividade.',
    price: 119.90,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_rFNbV2-EaRbZmX15d0zAFp3_O0CoAp9aZoaBajxbNw3Xob57-8CvKq5MNqP5xKySSVE9x0F1TQvN5lpxyt4_3Q0nmkIY0XoOZPr9v6PCY6O7iy1B8xAk4tobs6MqZWN50kQWt6j8x6rJWJC7vxx1SBN3Hepr_8Ghz_AMTKfQYOTt3me00behFYIAsSNnppNk4OlAoUdWPoAisp68e39zpS135TjS12A22nciD2kW0MVS9fcU6nn8RoyrSqBGLiM0BRY7W2EqvZU',
  },
  {
    id: '3',
    name: 'O Clássico de Respeito',
    description: 'Pão brioche, carne 160g, queijo prato, alface fresco, tomate e picles da casa.',
    price: 34.90,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA93YXIdrpKy5agpCwaQ2Tz8Zcvo9cazCUBQxdyhEymxdfRzqCw20Kh4H4P4w3ENNy8phIFB1dUbywTZTtIgwu_2ueSNmLUIJP-BBb3nKdF4-jNP1c-Wc88oVXhS-cNSIRThADJKuQOfulcyiMvxHr4zr3StK5gqs9kPjiJd2IPQzU--8fG7Sav5VOiOVAXVrPVBuCoWj9X5tPumzlFBfzFLvicboF0-aqqKLQNhTEhdr-ZJbh6MSlMe4aohbwibsJUI1epLMKn-48',
  },
];

export const DIFFERENTIALS: Differential[] = [
  {
    icon: 'Zap',
    title: 'Entrega Rápida',
    description: 'Seu lanche sai da chapa direto para o seu portão. Velocidade máxima.',
    color: 'primary',
  },
  {
    icon: 'Leaf',
    title: 'Ingredientes Frescos',
    description: 'Carne moída no dia e vegetais que parecem que acabaram de ser colhidos.',
    color: 'secondary',
  },
  {
    icon: 'Heart',
    title: 'Receita de Família',
    description: 'O segredo do tempero que vem de gerações, agora no seu burger.',
    color: 'primary',
  },
];
