import React, { useState, useEffect } from 'react';
import { Calendar, Users, Trophy, Settings, LogIn, UserPlus, FileText, CreditCard, BarChart3, AlertTriangle, Download, Upload, MapPin, Clock, CheckCircle, XCircle, Pause } from 'lucide-react';

export default function SMCompetitionApp() {
  const { useStoredState } = hatch;
  
  // Global state management
  const [currentUser, setCurrentUser] = useStoredState('currentUser', null);
  const [currentView, setCurrentView] = useStoredState('currentView', 'home');
  const [pilots, setPilots] = useStoredState('pilots', []);
  const [championships, setChampionships] = useStoredState('championships', []);
  const [categories, setCategories] = useStoredState('categories', []);
  const [stages, setStages] = useStoredState('stages', []);
  const [registrations, setRegistrations] = useStoredState('registrations', []);
  const [results, setResults] = useStoredState('results', []);
  const [penalties, setPenalties] = useStoredState('penalties', []);
  
  // Initialize default data
  useEffect(() => {
    if (categories.length === 0) {
      setCategories([
        { id: '1', name: 'Estreantes Feminina', minWeight: 70, maxAge: null, minAge: 13 },
        { id: '2', name: 'Estreantes Misto', minWeight: 70, maxAge: null, minAge: 13 },
        { id: '3', name: 'Novatos Misto', minWeight: 80, maxAge: null, minAge: 13 },
        { id: '4', name: 'Graduados', minWeight: 90, maxAge: null, minAge: 13 },
        { id: '5', name: 'Sênior', minWeight: 90, maxAge: null, minAge: 35 },
        { id: '6', name: 'Super Sênior', minWeight: 90, maxAge: null, minAge: 45 },
        { id: '7', name: 'Corrida dos Casais', minWeight: 140, maxAge: null, minAge: 13, type: 'duo' },
        { id: '8', name: 'Speed Angels', minWeight: 70, maxAge: null, minAge: 13, gender: 'female' },
        { id: '9', name: 'Depintor Racing', minWeight: 80, maxAge: null, minAge: 13 },
        { id: '10', name: 'Maníacos do Kart', minWeight: 90, maxAge: null, minAge: 13 }
      ]);
    }
    
    if (stages.length === 0) {
      const currentYear = new Date().getFullYear();
      const defaultStages = [];
      for (let i = 1; i <= 11; i++) {
        defaultStages.push({
          id: i.toString(),
          name: `Etapa ${i}`,
          date: new Date(currentYear, i - 1, i * 2 + 10),
          location: `Kartódromo SM - Etapa ${i}`,
          status: i === 1 ? 'active' : 'waiting',
          pricePerCategory: 150,
          isDoublePoints: i === 11
        });
      }
      setStages(defaultStages);
    }
  }, []);
  
  // Authentication functions
  const login = (credentials) => {
    // Admin login
    if (credentials.cpf === '29430977806' && credentials.password === '12345678') {
      setCurrentUser({ 
        id: 'admin', 
        name: 'Administrador', 
        email: 'admin@smcompetition.com', 
        role: 'admin' 
      });
      setCurrentView('admin');
      return true;
    }
    
    // Pilot login
    const pilot = pilots.find(p => 
      (p.email === credentials.email || p.cpf === credentials.cpf || p.phone === credentials.phone) &&
      p.password === credentials.password
    );
    
    if (pilot) {
      setCurrentUser({ ...pilot, role: 'pilot' });
      setCurrentView('dashboard');
      return true;
    }
    
    return false;
  };
  
  const logout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };
  
  const register = (pilotData) => {
    const newPilot = {
      id: Date.now().toString(),
      ...pilotData,
      registrationDate: new Date(),
      approved: false
    };
    setPilots([...pilots, newPilot]);
    return newPilot;
  };
  
  // Scoring system based on official rules
  const getPointsForPosition = (position) => {
    const pointsTable = {
      1: 42, 2: 37, 3: 35, 4: 33, 5: 31, 6: 30, 7: 29, 8: 28, 9: 27, 10: 26,
      11: 25, 12: 24, 13: 23, 14: 22, 15: 21, 16: 20, 17: 19, 18: 18, 19: 17, 20: 16,
      21: 15, 22: 14, 23: 13, 24: 12, 25: 11, 26: 10, 27: 9, 28: 8, 29: 7, 30: 6,
      31: 5, 32: 4, 33: 3, 34: 2, 35: 1, 36: 1
    };
    return pointsTable[position] || 1;
  };
  
  // Navigation component
  const Navigation = () => (
    <nav className="bg-red-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Trophy className="h-8 w-8" />
          <h1 className="text-xl font-bold">SM Competition 2025</h1>
        </div>
        
        {currentUser ? (
          <div className="flex items-center space-x-4">
            <span>Olá, {currentUser.name}</span>
            <button 
              onClick={logout}
              className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition-colors"
            >
              Sair
            </button>
          </div>
        ) : (
          <div className="flex space-x-2">
            <button 
              onClick={() => setCurrentView('login')}
              className="flex items-center space-x-2 bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition-colors"
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </button>
            <button 
              onClick={() => setCurrentView('register')}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              <span>Cadastro</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
  
  // Home page
  const HomePage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero section */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg p-8 mb-8">
          <h2 className="text-4xl font-bold mb-4">Campeonato de Kart SM Competition 2025</h2>
          <p className="text-xl mb-6">11 etapas emocionantes em diversas categorias</p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setCurrentView('register')}
              className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Cadastre-se Agora
            </button>
            <button 
              onClick={() => setCurrentView('rankings')}
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
            >
              Ver Rankings
            </button>
          </div>
        </div>
        
        {/* Next stages */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 col-span-full mb-4">Próximas Etapas</h3>
          {stages.slice(0, 3).map(stage => (
            <div key={stage.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">{stage.name}</h4>
                <span className={`px-2 py-1 rounded text-sm ${
                  stage.status === 'active' ? 'bg-green-100 text-green-800' :
                  stage.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {stage.status === 'active' ? 'Ativa' : 
                   stage.status === 'waiting' ? 'Aguardando' : 'Concluída'}
                </span>
              </div>
              
              <div className="space-y-2 text-gray-600">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  {stage.location}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {new Date(stage.date).toLocaleDateString('pt-BR')}
                </div>
                <div className="flex items-center">
                  <CreditCard className="h-4 w-4 mr-2" />
                  R$ {stage.pricePerCategory}/categoria
                </div>
              </div>
              
              {stage.isDoublePoints && (
                <div className="mt-4 bg-yellow-100 text-yellow-800 p-2 rounded text-sm font-medium">
                  🏆 Pontuação em dobro!
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Categories */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Categorias Disponíveis</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map(category => (
              <div key={category.id} className="border rounded-lg p-4">
                <h4 className="font-semibold text-lg mb-2">{category.name}</h4>
                <p className="text-gray-600 text-sm">Lastro mín: {category.minWeight}kg</p>
                {category.minAge && <p className="text-gray-600 text-sm">Idade mín: {category.minAge} anos</p>}
                {category.type === 'duo' && <p className="text-blue-600 text-sm font-medium">Duplas</p>}
                {category.gender === 'female' && <p className="text-pink-600 text-sm font-medium">Feminina</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
  
  // Login page
  const LoginPage = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '', cpf: '', phone: '' });
    const [loginType, setLoginType] = useState('email');
    const [error, setError] = useState('');
    
    const handleLogin = (e) => {
      e.preventDefault();
      setError('');
      
      if (!login(credentials)) {
        setError('Credenciais inválidas');
      }
    };
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <Trophy className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Login</h2>
            <p className="text-gray-600">Acesse sua conta</p>
          </div>
          
          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Login
              </label>
              <select 
                value={loginType} 
                onChange={(e) => setLoginType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="email">E-mail</option>
                <option value="cpf">CPF</option>
                <option value="phone">Telefone</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginType === 'email' ? 'E-mail' : loginType === 'cpf' ? 'CPF' : 'Telefone'}
              </label>
              <input
                type={loginType === 'email' ? 'email' : 'text'}
                value={credentials[loginType]}
                onChange={(e) => setCredentials({...credentials, [loginType]: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder={loginType === 'email' ? 'seu@email.com' : loginType === 'cpf' ? '000.000.000-00' : '(11) 99999-9999'}
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="********"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
            >
              Entrar
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button 
              onClick={() => setCurrentView('register')}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              Não tem conta? Cadastre-se
            </button>
          </div>
          
          <div className="mt-4 text-center">
            <button className="text-gray-600 hover:text-gray-800 text-sm transition-colors">
              Esqueci minha senha
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  // Registration page
  const RegisterPage = () => {
    const [formData, setFormData] = useState({
      fullName: '', pilotName: '', email: '', birthDate: '', phone: '', cpf: '', password: '', confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    
    const handleRegister = (e) => {
      e.preventDefault();
      setError('');
      
      // Validation
      if (formData.password !== formData.confirmPassword) {
        setError('Senhas não coincidem');
        return;
      }
      
      const birthDate = new Date(formData.birthDate);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 13) {
        setError('Idade mínima: 13 anos');
        return;
      }
      
      if (pilots.find(p => p.email === formData.email || p.cpf === formData.cpf)) {
        setError('E-mail ou CPF já cadastrado');
        return;
      }
      
      register(formData);
      setSuccess(true);
    };
    
    if (success) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Cadastro Realizado!</h2>
            <p className="text-gray-600 mb-6">Seu cadastro foi enviado para aprovação. Você receberá um e-mail quando for aprovado.</p>
            <button 
              onClick={() => setCurrentView('login')}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 transition-colors"
            >
              Fazer Login
            </button>
          </div>
        </div>
      );
    }
    
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <UserPlus className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Cadastro de Piloto</h2>
            <p className="text-gray-600">Preencha todos os dados para se cadastrar</p>
          </div>
          
          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Piloto</label>
                <input
                  type="text"
                  value={formData.pilotName}
                  onChange={(e) => setFormData({...formData, pilotName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data de Nascimento</label>
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="(11) 99999-9999"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                <input
                  type="text"
                  value={formData.cpf}
                  onChange={(e) => setFormData({...formData, cpf: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="000.000.000-00"
                  required
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Senha</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
            >
              Cadastrar
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button 
              onClick={() => setCurrentView('login')}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              Já tem conta? Faça login
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  // Pilot Dashboard
  const PilotDashboard = () => {
    const pilotRegistrations = registrations.filter(r => r.pilotId === currentUser.id);
    const pilotResults = results.filter(r => r.pilotId === currentUser.id);
    
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard do Piloto</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Inscrições</h3>
                <p className="text-2xl font-bold text-blue-600">{pilotRegistrations.length}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Corridas</h3>
                <p className="text-2xl font-bold text-green-600">{pilotResults.length}</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-800 mb-2">Pontos Totais</h3>
                <p className="text-2xl font-bold text-yellow-600">
                  {pilotResults.reduce((sum, r) => sum + (r.points || 0), 0)}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">Melhor Posição</h3>
                <p className="text-2xl font-bold text-purple-600">
                  {pilotResults.length > 0 ? Math.min(...pilotResults.map(r => r.position || 999)) + 'º' : '-'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Próximas Etapas</h3>
              <div className="space-y-4">
                {stages.filter(s => s.status === 'active' || s.status === 'waiting').slice(0, 3).map(stage => (
                  <div key={stage.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold">{stage.name}</h4>
                      <span className={`px-2 py-1 rounded text-sm ${
                        stage.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {stage.status === 'active' ? 'Inscrições abertas' : 'Em breve'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{stage.location}</p>
                    <p className="text-gray-600 text-sm mb-3">{new Date(stage.date).toLocaleDateString('pt-BR')}</p>
                    {stage.status === 'active' && (
                      <button 
                        onClick={() => setCurrentView('registration')}
                        className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors"
                      >
                        Inscrever-se
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Últimos Resultados</h3>
              <div className="space-y-3">
                {pilotResults.slice(-5).reverse().map(result => (
                  <div key={result.id} className="flex justify-between items-center border-b pb-2">
                    <div>
                      <p className="font-semibold">Etapa {result.stageId}</p>
                      <p className="text-sm text-gray-600">{result.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{result.position}º</p>
                      <p className="text-sm text-gray-600">{result.points} pts</p>
                    </div>
                  </div>
                ))}
                {pilotResults.length === 0 && (
                  <p className="text-gray-500 text-center py-4">Nenhum resultado ainda</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Stage Registration
  const StageRegistration = () => {
    const [selectedStage, setSelectedStage] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [showPayment, setShowPayment] = useState(false);
    
    useEffect(() => {
      if (selectedStage) {
        const stage = stages.find(s => s.id === selectedStage);
        if (stage) {
          setTotalPrice(selectedCategories.length * stage.pricePerCategory);
        }
      }
    }, [selectedStage, selectedCategories]);
    
    const handleCategoryToggle = (categoryId) => {
      setSelectedCategories(prev => 
        prev.includes(categoryId) 
          ? prev.filter(id => id !== categoryId)
          : [...prev, categoryId]
      );
    };
    
    const handleRegistration = () => {
      if (!selectedStage || selectedCategories.length === 0) {
        alert('Selecione uma etapa e pelo menos uma categoria');
        return;
      }
      setShowPayment(true);
    };
    
    const simulatePayment = () => {
      const newRegistration = {
        id: Date.now().toString(),
        pilotId: currentUser.id,
        stageId: selectedStage,
        categories: selectedCategories,
        totalPrice: totalPrice,
        paymentStatus: 'paid',
        registrationDate: new Date()
      };
      
      setRegistrations([...registrations, newRegistration]);
      alert('Pagamento simulado com sucesso! Inscrição confirmada.');
      setCurrentView('dashboard');
    };
    
    if (showPayment) {
      return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-6">
              <CreditCard className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800">Pagamento</h2>
              <p className="text-gray-600">Mercado Pago (Simulação)</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span>Etapa:</span>
                <span className="font-semibold">
                  {stages.find(s => s.id === selectedStage)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Categorias:</span>
                <span className="font-semibold">{selectedCategories.length}</span>
              </div>
              <div className="flex justify-between text-lg border-t pt-4">
                <span className="font-bold">Total:</span>
                <span className="font-bold text-green-600">R$ {totalPrice}</span>
              </div>
            </div>
            
            <button
              onClick={simulatePayment}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Pagar com Mercado Pago (Simulação)
            </button>
            
            <button
              onClick={() => setShowPayment(false)}
              className="w-full mt-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Voltar
            </button>
          </div>
        </div>
      );
    }
    
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Inscrição por Etapa</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Selecione a Etapa</h3>
              <div className="space-y-3">
                {stages.filter(s => s.status === 'active').map(stage => (
                  <label key={stage.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="stage"
                      value={stage.id}
                      checked={selectedStage === stage.id}
                      onChange={(e) => setSelectedStage(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{stage.name}</h4>
                      <p className="text-gray-600 text-sm">{stage.location}</p>
                      <p className="text-gray-600 text-sm">{new Date(stage.date).toLocaleDateString('pt-BR')}</p>
                      <p className="text-green-600 text-sm font-medium">R$ {stage.pricePerCategory}/categoria</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Selecione as Categorias</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category.id} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category.id)}
                      onChange={() => handleCategoryToggle(category.id)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{category.name}</h4>
                      <p className="text-gray-600 text-sm">Lastro mín: {category.minWeight}kg</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total da Inscrição:</span>
              <span className="text-2xl font-bold text-green-600">R$ {totalPrice}</span>
            </div>
            
            <button
              onClick={handleRegistration}
              disabled={!selectedStage || selectedCategories.length === 0}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Prosseguir para Pagamento
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  // Rankings page
  const RankingsPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    
    // Calculate rankings
    const calculateRankings = () => {
      const pilotScores = {};
      
      results.forEach(result => {
        if (selectedCategory !== 'all' && result.categoryId !== selectedCategory) return;
        
        if (!pilotScores[result.pilotId]) {
          pilotScores[result.pilotId] = {
            pilotId: result.pilotId,
            pilotName: pilots.find(p => p.id === result.pilotId)?.pilotName || 'Piloto',
            results: [],
            totalPoints: 0
          };
        }
        
        pilotScores[result.pilotId].results.push(result);
      });
      
      // Apply discard rule (best 9 out of 11)
      Object.keys(pilotScores).forEach(pilotId => {
        const pilotData = pilotScores[pilotId];
        pilotData.results.sort((a, b) => (b.points || 0) - (a.points || 0));
        
        // Take best 9 results
        const bestResults = pilotData.results.slice(0, 9);
        pilotData.totalPoints = bestResults.reduce((sum, r) => sum + (r.points || 0), 0);
      });
      
      return Object.values(pilotScores).sort((a, b) => b.totalPoints - a.totalPoints);
    };
    
    const rankings = calculateRankings();
    
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Rankings 2025</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filtrar por Categoria</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full max-w-md p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="all">Todas as categorias</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Pos.</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Piloto</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Pontos</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Corridas</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Melhor Pos.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {rankings.map((pilot, index) => (
                    <tr key={pilot.pilotId} className={index < 3 ? 'bg-yellow-50' : ''}>
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <span className={`font-bold ${
                            index === 0 ? 'text-yellow-600' :
                            index === 1 ? 'text-gray-500' :
                            index === 2 ? 'text-yellow-700' : 'text-gray-800'
                          }`}>
                            {index + 1}º
                          </span>
                          {index < 3 && <Trophy className={`h-4 w-4 ml-2 ${
                            index === 0 ? 'text-yellow-500' :
                            index === 1 ? 'text-gray-400' :
                            'text-yellow-600'
                          }`} />}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium">{pilot.pilotName}</td>
                      <td className="px-4 py-3 text-center font-bold text-red-600">
                        {pilot.totalPoints}
                      </td>
                      <td className="px-4 py-3 text-center">{pilot.results.length}</td>
                      <td className="px-4 py-3 text-center">
                        {pilot.results.length > 0 ? Math.min(...pilot.results.map(r => r.position || 999)) + 'º' : '-'}
                      </td>
                    </tr>
                  ))}
                  {rankings.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                        Nenhum resultado encontrado
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Admin Panel (simplified version)
  const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    
    const AdminDashboard = () => (
      <div className="space-y-6">
        <h3 className="text-xl font-bold">Dashboard Administrativo</h3>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Total de Pilotos</h4>
            <p className="text-2xl font-bold text-blue-600">{pilots.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Etapas Realizadas</h4>
            <p className="text-2xl font-bold text-green-600">
              {stages.filter(s => s.status === 'completed').length}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-800 mb-2">Inscrições Ativas</h4>
            <p className="text-2xl font-bold text-yellow-600">{registrations.length}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Receita Total</h4>
            <p className="text-2xl font-bold text-purple-600">
              R$ {registrations.reduce((sum, r) => sum + (r.totalPrice || 0), 0)}
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border p-6">
          <h4 className="font-semibold mb-4">Pilotos Pendentes de Aprovação</h4>
          <div className="space-y-2">
            {pilots.filter(p => !p.approved).map(pilot => (
              <div key={pilot.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium">{pilot.fullName}</p>
                  <p className="text-sm text-gray-600">{pilot.email}</p>
                </div>
                <button 
                  onClick={() => {
                    setPilots(pilots.map(p => p.id === pilot.id ? {...p, approved: true} : p));
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                >
                  Aprovar
                </button>
              </div>
            ))}
            {pilots.filter(p => !p.approved).length === 0 && (
              <p className="text-gray-500">Nenhum piloto pendente</p>
            )}
          </div>
        </div>
      </div>
    );
    
    const tabs = [
      { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
      { id: 'stages', name: 'Etapas', icon: Calendar },
      { id: 'pilots', name: 'Pilotos', icon: Users },
      { id: 'categories', name: 'Categorias', icon: Trophy },
      { id: 'results', name: 'Resultados', icon: FileText },
      { id: 'penalties', name: 'Penalidades', icon: AlertTriangle }
    ];
    
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md">
            <div className="border-b">
              <div className="flex overflow-x-auto">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-red-500 text-red-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="p-6">
              {activeTab === 'dashboard' && <AdminDashboard />}
              {activeTab !== 'dashboard' && (
                <div className="text-center py-12">
                  <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Funcionalidade "{tabs.find(t => t.id === activeTab)?.name}" em desenvolvimento</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Main render logic
  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'dashboard':
        return currentUser?.role === 'admin' ? <AdminPanel /> : <PilotDashboard />;
      case 'admin':
        return <AdminPanel />;
      case 'registration':
        return <StageRegistration />;
      case 'rankings':
        return <RankingsPage />;
      default:
        return <HomePage />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {renderCurrentView()}
      
      {/* Fixed bottom navigation for authenticated users */}
      {currentUser && currentUser.role === 'pilot' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="flex justify-around py-2">
            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`flex flex-col items-center p-2 ${currentView === 'dashboard' ? 'text-red-600' : 'text-gray-400'}`}
            >
              <BarChart3 className="h-6 w-6" />
              <span className="text-xs">Dashboard</span>
            </button>
            <button 
              onClick={() => setCurrentView('registration')}
              className={`flex flex-col items-center p-2 ${currentView === 'registration' ? 'text-red-600' : 'text-gray-400'}`}
            >
              <UserPlus className="h-6 w-6" />
              <span className="text-xs">Inscrever</span>
            </button>
            <button 
              onClick={() => setCurrentView('rankings')}
              className={`flex flex-col items-center p-2 ${currentView === 'rankings' ? 'text-red-600' : 'text-gray-400'}`}
            >
              <Trophy className="h-6 w-6" />
              <span className="text-xs">Rankings</span>
            </button>
            <button 
              onClick={() => setCurrentView('home')}
              className={`flex flex-col items-center p-2 ${currentView === 'home' ? 'text-red-600' : 'text-gray-400'}`}
            >
              <Calendar className="h-6 w-6" />
              <span className="text-xs">Etapas</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}