import { RegionData } from './types';

export const DATABASE: RegionData[] = [
  {
    id: 'sp-jardins',
    name: 'São Paulo - Jardins',
    keywords: ['são paulo', 'sp', 'jardins', 'sampa'],
    restaurants: [
      {
        id: 'green-life',
        name: '🥗 Green Life Station',
        style: 'Saladas e Bowman',
        dishes: [
          {
            id: 'bowl-proteico',
            name: 'Bowl Super Proteico de Frango',
            description: 'Cubos de frango orgânico grelhados, mix de folhas escuras, ovo de codorna, grão de bico e molho de iogurte com hortelã.',
            visualDescription: 'Uma tigela funda de cerâmica branca, ingredientes separados por cor, frango dourado brilhante no centro, molho escorrendo levemente pelas folhas verdes vibrantes.',
            calories: 450,
            protein: 42,
            carbs: 15,
            imagePlaceholder: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop&q=80'
          },
          {
            id: 'wrap-tuna',
            name: 'Wrap Low Carb de Atum',
            description: 'Massa integral fina, pasta de atum com ricota, cenoura ralada e rúcula.',
            visualDescription: 'Wrap cortado na diagonal mostrando o recheio generoso, prato de ardósia preta, acompanhado de chips de batata doce.',
            calories: 320,
            protein: 25,
            carbs: 20,
            imagePlaceholder: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'iron-burger',
        name: '💪 Iron Burger Fit',
        style: 'Lanches Saudáveis',
        dishes: [
          {
            id: 'monster-nopao',
            name: 'O Monstro (Sem Pão)',
            description: 'Dois hambúrgueres de patinho (180g cada), queijo cottage, envoltos em alface americana crocante (substituindo o pão).',
            visualDescription: 'Close-up no hambúrguer suculento envolto em folhas de alface verdes e frescas, gotas de água na alface, queijo branco contrastando com a carne.',
            calories: 580,
            protein: 60,
            carbs: 5,
            imagePlaceholder: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop&q=80'
          }
        ]
      }
    ]
  },
  {
    id: 'rj-leblon',
    name: 'Rio de Janeiro - Leblon',
    keywords: ['rio de janeiro', 'rj', 'rio', 'leblon', 'carioca'],
    restaurants: [
      {
        id: 'maromba-carioca',
        name: '🌊 Maromba Carioca',
        style: 'Comida Brasileira Fit',
        dishes: [
          {
            id: 'escondidinho-batata',
            name: 'Escondidinho de Batata Doce',
            description: 'Purê de batata doce com frango desfiado temperado com ervas finas e crosta de queijo minas.',
            visualDescription: 'Travessa individual de barro saindo fumaça, gratinado dourado por cima, decorado com um ramo de alecrim.',
            calories: 400,
            protein: 35,
            carbs: 40,
            imagePlaceholder: 'https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?w=600&h=400&fit=crop&q=80'
          }
        ]
      }
    ]
  }
];

export const INITIAL_GREETING = "Olá! Sou o iFood Fit AI. Para indicarmos as melhores opções saudáveis, onde você está agora? (Ex: SP - Jardins)";
export const ERROR_MSG = "Ainda não estamos operando nessa região com o modo Fit Beta. Tente 'São Paulo - Jardins' ou 'Rio de Janeiro - Leblon' para testar.";