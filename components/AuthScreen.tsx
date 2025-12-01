
import React, { useState } from 'react';
import { User } from '../types';
import { Button } from './Button';
import { UtensilsCrossed, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Simulação de Validação
    if (!email || !password || (!isLogin && !name)) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (isLogin) {
      // Mock Login Check
      if (email === 'teste@ifood.com.br' && password === '123456') {
        onLogin({ name: 'Usuário Teste', email });
      } else {
        setError('E-mail ou senha inválidos. Tente: teste@ifood.com.br / 123456');
      }
    } else {
      // Mock Register
      onLogin({ name, email });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative animate-fade-in-up">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 p-2 rounded-full bg-white text-gray-500 hover:text-ifood shadow-sm border border-gray-100 transition-colors flex items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft size={20} />
        Voltar para o Chat
      </button>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="bg-ifood w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-red-200">
          <UtensilsCrossed size={32} className="text-white" />
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
          {isLogin ? 'Entrar no iFood Fit AI' : 'Crie sua conta Fit'}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Seu assistente para uma alimentação saudável
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Nome Completo
                </label>
                <div className="mt-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required={!isLogin}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-ifood focus:border-ifood sm:text-sm bg-white text-gray-900"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Endereço de e-mail
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-ifood focus:border-ifood sm:text-sm bg-white text-gray-900"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Senha
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-ifood focus:border-ifood sm:text-sm pr-10 bg-white text-gray-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                  </div>
                </div>
              </div>
            )}

            <div>
              <Button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-ifood hover:bg-ifood-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ifood">
                {isLogin ? 'Entrar' : 'Cadastrar'}
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  {isLogin ? 'Novo por aqui?' : 'Já tem uma conta?'}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <Button 
                variant="ghost" 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
              >
                {isLogin ? 'Criar uma conta' : 'Fazer login'}
              </Button>
            </div>
          </div>
          
          {/* Test Helper */}
          {isLogin && (
            <div className="mt-4 text-center">
               <p className="text-xs text-gray-400">Teste: teste@ifood.com.br / 123456</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
