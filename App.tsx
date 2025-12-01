
import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid'; // We can use random string if uuid not available, but for now simple math random
import { Message, RegionData, Restaurant, Dish, User } from './types';
import { DATABASE, INITIAL_GREETING, ERROR_MSG } from './constants';
import { MessageBubble } from './components/MessageBubble';
import { InputArea } from './components/InputArea';
import { AuthScreen } from './components/AuthScreen';
import { UtensilsCrossed, ChevronLeft, LogOut, LogIn } from 'lucide-react';

// Simple ID generator since we can't import uuid easily without package.json changes
const generateId = () => Math.random().toString(36).substring(2, 9);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [showAuthScreen, setShowAuthScreen] = useState(false);
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentRegion, setCurrentRegion] = useState<RegionData | null>(null);
  const [lastAction, setLastAction] = useState<'AWAITING_REGION' | 'AWAITING_RESTAURANT' | 'VIEWING_DISHES'>('AWAITING_REGION');
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Initialize Chat on mount (Guest or User)
  useEffect(() => {
    if (messages.length === 0) {
      const greetingName = user ? ` ${user.name}` : "";
      addBotMessage(`Olá${greetingName}! Sou o iFood Fit AI. Para indicarmos as melhores opções saudáveis, onde você está agora? (Ex: SP - Jardins)`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addBotMessage = (text: string, payload?: { restaurantOptions?: Restaurant[], dishOptions?: Dish[] }) => {
    setIsTyping(true);
    // Simulate thinking delay
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: generateId(),
          text,
          sender: 'bot',
          timestamp: new Date(),
          ...payload
        }
      ]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: generateId(),
        text,
        sender: 'user',
        timestamp: new Date()
      }
    ]);
  };

  const handleUserResponse = (text: string) => {
    addUserMessage(text);
    
    // Logic Engine
    const normalizedText = text.toLowerCase().trim();

    // 1. If we are waiting for a region (or user wants to change region)
    if (lastAction === 'AWAITING_REGION' || !currentRegion) {
      const foundRegion = DATABASE.find(region => 
        region.keywords.some(keyword => normalizedText.includes(keyword))
      );

      if (foundRegion) {
        setCurrentRegion(foundRegion);
        setLastAction('AWAITING_RESTAURANT');
        addBotMessage(
          `Ótimo! Encontrei os seguintes restaurantes com opções Fit em **${foundRegion.name}**:`,
          { restaurantOptions: foundRegion.restaurants }
        );
      } else {
        addBotMessage(ERROR_MSG);
      }
      return;
    }

    // 2. If user types something else while in a region, maybe they want to go back or are chatting
    if (normalizedText.includes('voltar') || normalizedText.includes('região') || normalizedText.includes('sair')) {
       setCurrentRegion(null);
       setLastAction('AWAITING_REGION');
       addBotMessage("Sem problemas. Para qual região você gostaria de ir agora?");
       return;
    }

    // Default fallback if logic doesn't catch specific intents
    addBotMessage("Desculpe, não entendi. Você pode selecionar um restaurante da lista ou pedir para trocar de região.");
  };

  const handleSelectRestaurant = (restaurant: Restaurant) => {
    // Add a fake user message to make the flow look natural
    addUserMessage(`Quero ver o cardápio do ${restaurant.name}`);
    
    setLastAction('VIEWING_DISHES');
    addBotMessage(
      `Boa escolha! Aqui estão os pratos Fit mais pedidos no **${restaurant.name}**:`,
      { dishOptions: restaurant.dishes }
    );
  };

  const handleAddToCart = (dish: Dish) => {
    if (!user) {
      addBotMessage(`Para adicionar **${dish.name}** à sacola, você precisa entrar na sua conta primeiro.`);
      setTimeout(() => setShowAuthScreen(true), 1500);
      return;
    }
    addUserMessage(`Adicionar ${dish.name} à sacola`);
    addBotMessage(`✅ **${dish.name}** adicionado à sua Sacola Fit com sucesso!\n\nDeseja ver mais pratos ou finalizar o pedido? (Simulação)`);
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setShowAuthScreen(false);
    // Optional: Add a system message notifying login
    setMessages(prev => [
      ...prev, 
      {
        id: generateId(),
        text: `Login realizado com sucesso! Bem-vindo(a), ${loggedInUser.name}.`,
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  const handleLogout = () => {
    setUser(null);
    // We don't clear messages anymore, just log out state
    setMessages(prev => [
      ...prev, 
      {
        id: generateId(),
        text: `Você saiu da conta. Ainda pode continuar conversando como visitante.`,
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  // Render Auth Screen Overlay
  if (showAuthScreen) {
    return <AuthScreen onLogin={handleLoginSuccess} onBack={() => setShowAuthScreen(false)} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      
      {/* Header */}
      <header className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
           {currentRegion && (
             <button onClick={() => {
                setCurrentRegion(null);
                setLastAction('AWAITING_REGION');
                addBotMessage("Tudo bem. Onde você está agora?");
             }} className="mr-1 text-gray-500 hover:text-ifood">
               <ChevronLeft size={24} />
             </button>
           )}
           <div className="bg-ifood p-1.5 rounded-lg">
             <UtensilsCrossed size={20} className="text-white" />
           </div>
           <div>
             <h1 className="font-bold text-lg leading-tight text-gray-800">iFood Fit AI</h1>
             <p className="text-xs text-green-600 font-medium flex items-center gap-1">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               Online
             </p>
           </div>
        </div>
        
        <div className="flex items-center gap-3">
          {currentRegion && (
            <span className="hidden md:block text-xs font-semibold px-3 py-1 bg-gray-100 rounded-full text-gray-600 border border-gray-200">
              📍 {currentRegion.name}
            </span>
          )}
          
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-sm text-gray-600 font-medium">
                {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-ifood hover:bg-red-50 rounded-full transition-colors"
                title="Sair"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowAuthScreen(true)}
              className="px-4 py-1.5 bg-ifood text-white text-sm font-bold rounded-full shadow-sm hover:bg-ifood-dark transition-colors flex items-center gap-2"
            >
              Entrar
              <LogIn size={16} />
            </button>
          )}
        </div>
      </header>

      {/* Chat Container */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 scroll-smooth no-scrollbar">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-8 mt-4">
             <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Hoje</p>
          </div>

          {messages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              onSelectRestaurant={handleSelectRestaurant}
              onAddToCart={handleAddToCart}
            />
          ))}

          {isTyping && (
            <div className="flex justify-start mb-6 animate-fade-in-up">
               <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
               </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      {/* Input */}
      <InputArea 
        onSendMessage={handleUserResponse} 
        disabled={isTyping} 
        placeholder={
          lastAction === 'AWAITING_REGION' ? "Digite sua região (Ex: SP - Jardins)..." : "Digite sua mensagem..."
        }
      />

    </div>
  );
};

export default App;
