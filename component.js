// <stdin>
import React, { useState, useEffect } from "https://esm.sh/react@18.2.0";
import { Calendar, Users, Trophy, Settings, LogIn, UserPlus, FileText, CreditCard, BarChart3, AlertTriangle, Download, Upload, MapPin, Clock, CheckCircle, XCircle, Pause } from "https://esm.sh/lucide-react?deps=react@18.2.0,react-dom@18.2.0";
function SMCompetitionApp() {
  const { useStoredState } = hatch;
  const [currentUser, setCurrentUser] = useStoredState("currentUser", null);
  const [currentView, setCurrentView] = useStoredState("currentView", "home");
  const [pilots, setPilots] = useStoredState("pilots", []);
  const [championships, setChampionships] = useStoredState("championships", []);
  const [categories, setCategories] = useStoredState("categories", []);
  const [stages, setStages] = useStoredState("stages", []);
  const [registrations, setRegistrations] = useStoredState("registrations", []);
  const [results, setResults] = useStoredState("results", []);
  const [penalties, setPenalties] = useStoredState("penalties", []);
  useEffect(() => {
    if (categories.length === 0) {
      setCategories([
        { id: "1", name: "Estreantes Feminina", minWeight: 70, maxAge: null, minAge: 13 },
        { id: "2", name: "Estreantes Misto", minWeight: 70, maxAge: null, minAge: 13 },
        { id: "3", name: "Novatos Misto", minWeight: 80, maxAge: null, minAge: 13 },
        { id: "4", name: "Graduados", minWeight: 90, maxAge: null, minAge: 13 },
        { id: "5", name: "S\xEAnior", minWeight: 90, maxAge: null, minAge: 35 },
        { id: "6", name: "Super S\xEAnior", minWeight: 90, maxAge: null, minAge: 45 },
        { id: "7", name: "Corrida dos Casais", minWeight: 140, maxAge: null, minAge: 13, type: "duo" },
        { id: "8", name: "Speed Angels", minWeight: 70, maxAge: null, minAge: 13, gender: "female" },
        { id: "9", name: "Depintor Racing", minWeight: 80, maxAge: null, minAge: 13 },
        { id: "10", name: "Man\xEDacos do Kart", minWeight: 90, maxAge: null, minAge: 13 }
      ]);
    }
    if (stages.length === 0) {
      const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
      const defaultStages = [];
      for (let i = 1; i <= 11; i++) {
        defaultStages.push({
          id: i.toString(),
          name: `Etapa ${i}`,
          date: new Date(currentYear, i - 1, i * 2 + 10),
          location: `Kart\xF3dromo SM - Etapa ${i}`,
          status: i === 1 ? "active" : "waiting",
          pricePerCategory: 150,
          isDoublePoints: i === 11
        });
      }
      setStages(defaultStages);
    }
  }, []);
  const login = (credentials) => {
    if (credentials.cpf === "29430977806" && credentials.password === "12345678") {
      setCurrentUser({
        id: "admin",
        name: "Administrador",
        email: "admin@smcompetition.com",
        role: "admin"
      });
      setCurrentView("admin");
      return true;
    }
    const pilot = pilots.find(
      (p) => (p.email === credentials.email || p.cpf === credentials.cpf || p.phone === credentials.phone) && p.password === credentials.password
    );
    if (pilot) {
      setCurrentUser({ ...pilot, role: "pilot" });
      setCurrentView("dashboard");
      return true;
    }
    return false;
  };
  const logout = () => {
    setCurrentUser(null);
    setCurrentView("home");
  };
  const register = (pilotData) => {
    const newPilot = {
      id: Date.now().toString(),
      ...pilotData,
      registrationDate: /* @__PURE__ */ new Date(),
      approved: false
    };
    setPilots([...pilots, newPilot]);
    return newPilot;
  };
  const getPointsForPosition = (position) => {
    const pointsTable = {
      1: 42,
      2: 37,
      3: 35,
      4: 33,
      5: 31,
      6: 30,
      7: 29,
      8: 28,
      9: 27,
      10: 26,
      11: 25,
      12: 24,
      13: 23,
      14: 22,
      15: 21,
      16: 20,
      17: 19,
      18: 18,
      19: 17,
      20: 16,
      21: 15,
      22: 14,
      23: 13,
      24: 12,
      25: 11,
      26: 10,
      27: 9,
      28: 8,
      29: 7,
      30: 6,
      31: 5,
      32: 4,
      33: 3,
      34: 2,
      35: 1,
      36: 1
    };
    return pointsTable[position] || 1;
  };
  const Navigation = () => /* @__PURE__ */ React.createElement("nav", { className: "bg-red-600 text-white p-4 shadow-lg" }, /* @__PURE__ */ React.createElement("div", { className: "container mx-auto flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ React.createElement(Trophy, { className: "h-8 w-8" }), /* @__PURE__ */ React.createElement("h1", { className: "text-xl font-bold" }, "SM Competition 2025")), currentUser ? /* @__PURE__ */ React.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ React.createElement("span", null, "Ol\xE1, ", currentUser.name), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: logout,
      className: "bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition-colors"
    },
    "Sair"
  )) : /* @__PURE__ */ React.createElement("div", { className: "flex space-x-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("login"),
      className: "flex items-center space-x-2 bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition-colors"
    },
    /* @__PURE__ */ React.createElement(LogIn, { className: "h-4 w-4" }),
    /* @__PURE__ */ React.createElement("span", null, "Login")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("register"),
      className: "flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition-colors"
    },
    /* @__PURE__ */ React.createElement(UserPlus, { className: "h-4 w-4" }),
    /* @__PURE__ */ React.createElement("span", null, "Cadastro")
  ))));
  const HomePage = () => /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50" }, /* @__PURE__ */ React.createElement("div", { className: "container mx-auto px-4 py-8" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg p-8 mb-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-4xl font-bold mb-4" }, "Campeonato de Kart SM Competition 2025"), /* @__PURE__ */ React.createElement("p", { className: "text-xl mb-6" }, "11 etapas emocionantes em diversas categorias"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-4" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("register"),
      className: "bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
    },
    "Cadastre-se Agora"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("rankings"),
      className: "border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
    },
    "Ver Rankings"
  ))), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" }, /* @__PURE__ */ React.createElement("h3", { className: "text-2xl font-bold text-gray-800 col-span-full mb-4" }, "Pr\xF3ximas Etapas"), stages.slice(0, 3).map((stage) => /* @__PURE__ */ React.createElement("div", { key: stage.id, className: "bg-white rounded-lg shadow-md p-6" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-4" }, /* @__PURE__ */ React.createElement("h4", { className: "text-lg font-semibold" }, stage.name), /* @__PURE__ */ React.createElement("span", { className: `px-2 py-1 rounded text-sm ${stage.status === "active" ? "bg-green-100 text-green-800" : stage.status === "waiting" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}` }, stage.status === "active" ? "Ativa" : stage.status === "waiting" ? "Aguardando" : "Conclu\xEDda")), /* @__PURE__ */ React.createElement("div", { className: "space-y-2 text-gray-600" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center" }, /* @__PURE__ */ React.createElement(MapPin, { className: "h-4 w-4 mr-2" }), stage.location), /* @__PURE__ */ React.createElement("div", { className: "flex items-center" }, /* @__PURE__ */ React.createElement(Clock, { className: "h-4 w-4 mr-2" }), new Date(stage.date).toLocaleDateString("pt-BR")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center" }, /* @__PURE__ */ React.createElement(CreditCard, { className: "h-4 w-4 mr-2" }), "R$ ", stage.pricePerCategory, "/categoria")), stage.isDoublePoints && /* @__PURE__ */ React.createElement("div", { className: "mt-4 bg-yellow-100 text-yellow-800 p-2 rounded text-sm font-medium" }, "\u{1F3C6} Pontua\xE7\xE3o em dobro!")))), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md p-6 mb-8" }, /* @__PURE__ */ React.createElement("h3", { className: "text-2xl font-bold text-gray-800 mb-4" }, "Categorias Dispon\xEDveis"), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" }, categories.map((category) => /* @__PURE__ */ React.createElement("div", { key: category.id, className: "border rounded-lg p-4" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold text-lg mb-2" }, category.name), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm" }, "Lastro m\xEDn: ", category.minWeight, "kg"), category.minAge && /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm" }, "Idade m\xEDn: ", category.minAge, " anos"), category.type === "duo" && /* @__PURE__ */ React.createElement("p", { className: "text-blue-600 text-sm font-medium" }, "Duplas"), category.gender === "female" && /* @__PURE__ */ React.createElement("p", { className: "text-pink-600 text-sm font-medium" }, "Feminina")))))));
  const LoginPage = () => {
    const [credentials, setCredentials] = useState({ email: "", password: "", cpf: "", phone: "" });
    const [loginType, setLoginType] = useState("email");
    const [error, setError] = useState("");
    const handleLogin = (e) => {
      e.preventDefault();
      setError("");
      if (!login(credentials)) {
        setError("Credenciais inv\xE1lidas");
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-md w-full bg-white rounded-lg shadow-md p-8" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-8" }, /* @__PURE__ */ React.createElement(Trophy, { className: "h-12 w-12 text-red-600 mx-auto mb-4" }), /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800" }, "Login"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600" }, "Acesse sua conta")), error && /* @__PURE__ */ React.createElement("div", { className: "mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" }, error), /* @__PURE__ */ React.createElement("form", { onSubmit: handleLogin }, /* @__PURE__ */ React.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-2" }, "Tipo de Login"), /* @__PURE__ */ React.createElement(
      "select",
      {
        value: loginType,
        onChange: (e) => setLoginType(e.target.value),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
      },
      /* @__PURE__ */ React.createElement("option", { value: "email" }, "E-mail"),
      /* @__PURE__ */ React.createElement("option", { value: "cpf" }, "CPF"),
      /* @__PURE__ */ React.createElement("option", { value: "phone" }, "Telefone")
    )), /* @__PURE__ */ React.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-2" }, loginType === "email" ? "E-mail" : loginType === "cpf" ? "CPF" : "Telefone"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: loginType === "email" ? "email" : "text",
        value: credentials[loginType],
        onChange: (e) => setCredentials({ ...credentials, [loginType]: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        placeholder: loginType === "email" ? "seu@email.com" : loginType === "cpf" ? "000.000.000-00" : "(11) 99999-9999",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "mb-6" }, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-2" }, "Senha"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        value: credentials.password,
        onChange: (e) => setCredentials({ ...credentials, password: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        placeholder: "********",
        required: true
      }
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "submit",
        className: "w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
      },
      "Entrar"
    )), /* @__PURE__ */ React.createElement("div", { className: "mt-6 text-center" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setCurrentView("register"),
        className: "text-red-600 hover:text-red-800 transition-colors"
      },
      "N\xE3o tem conta? Cadastre-se"
    )), /* @__PURE__ */ React.createElement("div", { className: "mt-4 text-center" }, /* @__PURE__ */ React.createElement("button", { className: "text-gray-600 hover:text-gray-800 text-sm transition-colors" }, "Esqueci minha senha"))));
  };
  const RegisterPage = () => {
    const [formData, setFormData] = useState({
      fullName: "",
      pilotName: "",
      email: "",
      birthDate: "",
      phone: "",
      cpf: "",
      password: "",
      confirmPassword: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const handleRegister = (e) => {
      e.preventDefault();
      setError("");
      if (formData.password !== formData.confirmPassword) {
        setError("Senhas n\xE3o coincidem");
        return;
      }
      const birthDate = new Date(formData.birthDate);
      const today = /* @__PURE__ */ new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 13) {
        setError("Idade m\xEDnima: 13 anos");
        return;
      }
      if (pilots.find((p) => p.email === formData.email || p.cpf === formData.cpf)) {
        setError("E-mail ou CPF j\xE1 cadastrado");
        return;
      }
      register(formData);
      setSuccess(true);
    };
    if (success) {
      return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center" }, /* @__PURE__ */ React.createElement(CheckCircle, { className: "h-16 w-16 text-green-600 mx-auto mb-4" }), /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800 mb-4" }, "Cadastro Realizado!"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 mb-6" }, "Seu cadastro foi enviado para aprova\xE7\xE3o. Voc\xEA receber\xE1 um e-mail quando for aprovado."), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setCurrentView("login"),
          className: "w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 transition-colors"
        },
        "Fazer Login"
      )));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 py-8 px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-8" }, /* @__PURE__ */ React.createElement(UserPlus, { className: "h-12 w-12 text-red-600 mx-auto mb-4" }), /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800" }, "Cadastro de Piloto"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600" }, "Preencha todos os dados para se cadastrar")), error && /* @__PURE__ */ React.createElement("div", { className: "mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" }, error), /* @__PURE__ */ React.createElement("form", { onSubmit: handleRegister, className: "space-y-4" }, /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Nome Completo"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value: formData.fullName,
        onChange: (e) => setFormData({ ...formData, fullName: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Nome de Piloto"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value: formData.pilotName,
        onChange: (e) => setFormData({ ...formData, pilotName: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    ))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "E-mail"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "email",
        value: formData.email,
        onChange: (e) => setFormData({ ...formData, email: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-3 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Data de Nascimento"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "date",
        value: formData.birthDate,
        onChange: (e) => setFormData({ ...formData, birthDate: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Telefone"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "tel",
        value: formData.phone,
        onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        placeholder: "(11) 99999-9999",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "CPF"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value: formData.cpf,
        onChange: (e) => setFormData({ ...formData, cpf: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        placeholder: "000.000.000-00",
        required: true
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Senha"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        value: formData.password,
        onChange: (e) => setFormData({ ...formData, password: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-1" }, "Confirmar Senha"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        value: formData.confirmPassword,
        onChange: (e) => setFormData({ ...formData, confirmPassword: e.target.value }),
        className: "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500",
        required: true
      }
    ))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "submit",
        className: "w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
      },
      "Cadastrar"
    )), /* @__PURE__ */ React.createElement("div", { className: "mt-6 text-center" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setCurrentView("login"),
        className: "text-red-600 hover:text-red-800 transition-colors"
      },
      "J\xE1 tem conta? Fa\xE7a login"
    ))));
  };
  const PilotDashboard = () => {
    const pilotRegistrations = registrations.filter((r) => r.pilotId === currentUser.id);
    const pilotResults = results.filter((r) => r.pilotId === currentUser.id);
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50" }, /* @__PURE__ */ React.createElement("div", { className: "container mx-auto px-4 py-8" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md p-6 mb-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800 mb-4" }, "Dashboard do Piloto"), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-4 gap-6" }, /* @__PURE__ */ React.createElement("div", { className: "bg-blue-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-blue-800 mb-2" }, "Inscri\xE7\xF5es"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-blue-600" }, pilotRegistrations.length)), /* @__PURE__ */ React.createElement("div", { className: "bg-green-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-green-800 mb-2" }, "Corridas"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-green-600" }, pilotResults.length)), /* @__PURE__ */ React.createElement("div", { className: "bg-yellow-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-yellow-800 mb-2" }, "Pontos Totais"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-yellow-600" }, pilotResults.reduce((sum, r) => sum + (r.points || 0), 0))), /* @__PURE__ */ React.createElement("div", { className: "bg-purple-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-purple-800 mb-2" }, "Melhor Posi\xE7\xE3o"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-purple-600" }, pilotResults.length > 0 ? Math.min(...pilotResults.map((r) => r.position || 999)) + "\xBA" : "-")))), /* @__PURE__ */ React.createElement("div", { className: "grid lg:grid-cols-2 gap-8" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md p-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold text-gray-800 mb-4" }, "Pr\xF3ximas Etapas"), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, stages.filter((s) => s.status === "active" || s.status === "waiting").slice(0, 3).map((stage) => /* @__PURE__ */ React.createElement("div", { key: stage.id, className: "border rounded-lg p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-2" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold" }, stage.name), /* @__PURE__ */ React.createElement("span", { className: `px-2 py-1 rounded text-sm ${stage.status === "active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}` }, stage.status === "active" ? "Inscri\xE7\xF5es abertas" : "Em breve")), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm mb-3" }, stage.location), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm mb-3" }, new Date(stage.date).toLocaleDateString("pt-BR")), stage.status === "active" && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setCurrentView("registration"),
        className: "w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors"
      },
      "Inscrever-se"
    ))))), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md p-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold text-gray-800 mb-4" }, "\xDAltimos Resultados"), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, pilotResults.slice(-5).reverse().map((result) => /* @__PURE__ */ React.createElement("div", { key: result.id, className: "flex justify-between items-center border-b pb-2" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Etapa ", result.stageId), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-600" }, result.category)), /* @__PURE__ */ React.createElement("div", { className: "text-right" }, /* @__PURE__ */ React.createElement("p", { className: "font-bold text-lg" }, result.position, "\xBA"), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-600" }, result.points, " pts")))), pilotResults.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "text-gray-500 text-center py-4" }, "Nenhum resultado ainda"))))));
  };
  const StageRegistration = () => {
    const [selectedStage, setSelectedStage] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [showPayment, setShowPayment] = useState(false);
    useEffect(() => {
      if (selectedStage) {
        const stage = stages.find((s) => s.id === selectedStage);
        if (stage) {
          setTotalPrice(selectedCategories.length * stage.pricePerCategory);
        }
      }
    }, [selectedStage, selectedCategories]);
    const handleCategoryToggle = (categoryId) => {
      setSelectedCategories(
        (prev) => prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
      );
    };
    const handleRegistration = () => {
      if (!selectedStage || selectedCategories.length === 0) {
        alert("Selecione uma etapa e pelo menos uma categoria");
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
        totalPrice,
        paymentStatus: "paid",
        registrationDate: /* @__PURE__ */ new Date()
      };
      setRegistrations([...registrations, newRegistration]);
      alert("Pagamento simulado com sucesso! Inscri\xE7\xE3o confirmada.");
      setCurrentView("dashboard");
    };
    if (showPayment) {
      return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 py-8 px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-md mx-auto bg-white rounded-lg shadow-md p-8" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-6" }, /* @__PURE__ */ React.createElement(CreditCard, { className: "h-12 w-12 text-green-600 mx-auto mb-4" }), /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800" }, "Pagamento"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600" }, "Mercado Pago (Simula\xE7\xE3o)")), /* @__PURE__ */ React.createElement("div", { className: "space-y-4 mb-6" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between" }, /* @__PURE__ */ React.createElement("span", null, "Etapa:"), /* @__PURE__ */ React.createElement("span", { className: "font-semibold" }, stages.find((s) => s.id === selectedStage)?.name)), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between" }, /* @__PURE__ */ React.createElement("span", null, "Categorias:"), /* @__PURE__ */ React.createElement("span", { className: "font-semibold" }, selectedCategories.length)), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between text-lg border-t pt-4" }, /* @__PURE__ */ React.createElement("span", { className: "font-bold" }, "Total:"), /* @__PURE__ */ React.createElement("span", { className: "font-bold text-green-600" }, "R$ ", totalPrice))), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: simulatePayment,
          className: "w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors"
        },
        "Pagar com Mercado Pago (Simula\xE7\xE3o)"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setShowPayment(false),
          className: "w-full mt-3 text-gray-600 hover:text-gray-800 transition-colors"
        },
        "Voltar"
      )));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 py-8 px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800 mb-6" }, "Inscri\xE7\xE3o por Etapa"), /* @__PURE__ */ React.createElement("div", { className: "grid lg:grid-cols-2 gap-8" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-semibold mb-4" }, "Selecione a Etapa"), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, stages.filter((s) => s.status === "active").map((stage) => /* @__PURE__ */ React.createElement("label", { key: stage.id, className: "flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "radio",
        name: "stage",
        value: stage.id,
        checked: selectedStage === stage.id,
        onChange: (e) => setSelectedStage(e.target.value),
        className: "mr-3"
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold" }, stage.name), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm" }, stage.location), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm" }, new Date(stage.date).toLocaleDateString("pt-BR")), /* @__PURE__ */ React.createElement("p", { className: "text-green-600 text-sm font-medium" }, "R$ ", stage.pricePerCategory, "/categoria")))))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-semibold mb-4" }, "Selecione as Categorias"), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, categories.map((category) => /* @__PURE__ */ React.createElement("label", { key: category.id, className: "flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        checked: selectedCategories.includes(category.id),
        onChange: () => handleCategoryToggle(category.id),
        className: "mr-3"
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold" }, category.name), /* @__PURE__ */ React.createElement("p", { className: "text-gray-600 text-sm" }, "Lastro m\xEDn: ", category.minWeight, "kg"))))))), /* @__PURE__ */ React.createElement("div", { className: "mt-8 p-4 bg-gray-50 rounded-lg" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-lg font-semibold" }, "Total da Inscri\xE7\xE3o:"), /* @__PURE__ */ React.createElement("span", { className: "text-2xl font-bold text-green-600" }, "R$ ", totalPrice)), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: handleRegistration,
        disabled: !selectedStage || selectedCategories.length === 0,
        className: "w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      },
      "Prosseguir para Pagamento"
    ))));
  };
  const RankingsPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const calculateRankings = () => {
      const pilotScores = {};
      results.forEach((result) => {
        if (selectedCategory !== "all" && result.categoryId !== selectedCategory) return;
        if (!pilotScores[result.pilotId]) {
          pilotScores[result.pilotId] = {
            pilotId: result.pilotId,
            pilotName: pilots.find((p) => p.id === result.pilotId)?.pilotName || "Piloto",
            results: [],
            totalPoints: 0
          };
        }
        pilotScores[result.pilotId].results.push(result);
      });
      Object.keys(pilotScores).forEach((pilotId) => {
        const pilotData = pilotScores[pilotId];
        pilotData.results.sort((a, b) => (b.points || 0) - (a.points || 0));
        const bestResults = pilotData.results.slice(0, 9);
        pilotData.totalPoints = bestResults.reduce((sum, r) => sum + (r.points || 0), 0);
      });
      return Object.values(pilotScores).sort((a, b) => b.totalPoints - a.totalPoints);
    };
    const rankings = calculateRankings();
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50 py-8 px-4" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md p-6 mb-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold text-gray-800 mb-4" }, "Rankings 2025"), /* @__PURE__ */ React.createElement("div", { className: "mb-6" }, /* @__PURE__ */ React.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-2" }, "Filtrar por Categoria"), /* @__PURE__ */ React.createElement(
      "select",
      {
        value: selectedCategory,
        onChange: (e) => setSelectedCategory(e.target.value),
        className: "w-full max-w-md p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
      },
      /* @__PURE__ */ React.createElement("option", { value: "all" }, "Todas as categorias"),
      categories.map((category) => /* @__PURE__ */ React.createElement("option", { key: category.id, value: category.id }, category.name))
    )), /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-gray-50" }, /* @__PURE__ */ React.createElement("th", { className: "px-4 py-3 text-left font-semibold text-gray-700" }, "Pos."), /* @__PURE__ */ React.createElement("th", { className: "px-4 py-3 text-left font-semibold text-gray-700" }, "Piloto"), /* @__PURE__ */ React.createElement("th", { className: "px-4 py-3 text-center font-semibold text-gray-700" }, "Pontos"), /* @__PURE__ */ React.createElement("th", { className: "px-4 py-3 text-center font-semibold text-gray-700" }, "Corridas"), /* @__PURE__ */ React.createElement("th", { className: "px-4 py-3 text-center font-semibold text-gray-700" }, "Melhor Pos."))), /* @__PURE__ */ React.createElement("tbody", { className: "divide-y divide-gray-200" }, rankings.map((pilot, index) => /* @__PURE__ */ React.createElement("tr", { key: pilot.pilotId, className: index < 3 ? "bg-yellow-50" : "" }, /* @__PURE__ */ React.createElement("td", { className: "px-4 py-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center" }, /* @__PURE__ */ React.createElement("span", { className: `font-bold ${index === 0 ? "text-yellow-600" : index === 1 ? "text-gray-500" : index === 2 ? "text-yellow-700" : "text-gray-800"}` }, index + 1, "\xBA"), index < 3 && /* @__PURE__ */ React.createElement(Trophy, { className: `h-4 w-4 ml-2 ${index === 0 ? "text-yellow-500" : index === 1 ? "text-gray-400" : "text-yellow-600"}` }))), /* @__PURE__ */ React.createElement("td", { className: "px-4 py-3 font-medium" }, pilot.pilotName), /* @__PURE__ */ React.createElement("td", { className: "px-4 py-3 text-center font-bold text-red-600" }, pilot.totalPoints), /* @__PURE__ */ React.createElement("td", { className: "px-4 py-3 text-center" }, pilot.results.length), /* @__PURE__ */ React.createElement("td", { className: "px-4 py-3 text-center" }, pilot.results.length > 0 ? Math.min(...pilot.results.map((r) => r.position || 999)) + "\xBA" : "-"))), rankings.length === 0 && /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", { colSpan: "5", className: "px-4 py-8 text-center text-gray-500" }, "Nenhum resultado encontrado"))))))));
  };
  const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const AdminDashboard = () => /* @__PURE__ */ React.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold" }, "Dashboard Administrativo"), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-4 gap-6" }, /* @__PURE__ */ React.createElement("div", { className: "bg-blue-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold text-blue-800 mb-2" }, "Total de Pilotos"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-blue-600" }, pilots.length)), /* @__PURE__ */ React.createElement("div", { className: "bg-green-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold text-green-800 mb-2" }, "Etapas Realizadas"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-green-600" }, stages.filter((s) => s.status === "completed").length)), /* @__PURE__ */ React.createElement("div", { className: "bg-yellow-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold text-yellow-800 mb-2" }, "Inscri\xE7\xF5es Ativas"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-yellow-600" }, registrations.length)), /* @__PURE__ */ React.createElement("div", { className: "bg-purple-50 p-4 rounded-lg" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold text-purple-800 mb-2" }, "Receita Total"), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold text-purple-600" }, "R$ ", registrations.reduce((sum, r) => sum + (r.totalPrice || 0), 0)))), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg border p-6" }, /* @__PURE__ */ React.createElement("h4", { className: "font-semibold mb-4" }, "Pilotos Pendentes de Aprova\xE7\xE3o"), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, pilots.filter((p) => !p.approved).map((pilot) => /* @__PURE__ */ React.createElement("div", { key: pilot.id, className: "flex justify-between items-center p-3 bg-gray-50 rounded" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "font-medium" }, pilot.fullName), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-600" }, pilot.email)), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          setPilots(pilots.map((p) => p.id === pilot.id ? { ...p, approved: true } : p));
        },
        className: "bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
      },
      "Aprovar"
    ))), pilots.filter((p) => !p.approved).length === 0 && /* @__PURE__ */ React.createElement("p", { className: "text-gray-500" }, "Nenhum piloto pendente"))));
    const tabs = [
      { id: "dashboard", name: "Dashboard", icon: BarChart3 },
      { id: "stages", name: "Etapas", icon: Calendar },
      { id: "pilots", name: "Pilotos", icon: Users },
      { id: "categories", name: "Categorias", icon: Trophy },
      { id: "results", name: "Resultados", icon: FileText },
      { id: "penalties", name: "Penalidades", icon: AlertTriangle }
    ];
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50" }, /* @__PURE__ */ React.createElement("div", { className: "container mx-auto px-4 py-8" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-lg shadow-md" }, /* @__PURE__ */ React.createElement("div", { className: "border-b" }, /* @__PURE__ */ React.createElement("div", { className: "flex overflow-x-auto" }, tabs.map((tab) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: tab.id,
        onClick: () => setActiveTab(tab.id),
        className: `flex items-center space-x-2 px-6 py-4 border-b-2 transition-colors ${activeTab === tab.id ? "border-red-500 text-red-600" : "border-transparent text-gray-500 hover:text-gray-700"}`
      },
      /* @__PURE__ */ React.createElement(tab.icon, { className: "h-4 w-4" }),
      /* @__PURE__ */ React.createElement("span", null, tab.name)
    )))), /* @__PURE__ */ React.createElement("div", { className: "p-6" }, activeTab === "dashboard" && /* @__PURE__ */ React.createElement(AdminDashboard, null), activeTab !== "dashboard" && /* @__PURE__ */ React.createElement("div", { className: "text-center py-12" }, /* @__PURE__ */ React.createElement(Settings, { className: "h-12 w-12 text-gray-400 mx-auto mb-4" }), /* @__PURE__ */ React.createElement("p", { className: "text-gray-500" }, 'Funcionalidade "', tabs.find((t) => t.id === activeTab)?.name, '" em desenvolvimento'))))));
  };
  const renderCurrentView = () => {
    switch (currentView) {
      case "home":
        return /* @__PURE__ */ React.createElement(HomePage, null);
      case "login":
        return /* @__PURE__ */ React.createElement(LoginPage, null);
      case "register":
        return /* @__PURE__ */ React.createElement(RegisterPage, null);
      case "dashboard":
        return currentUser?.role === "admin" ? /* @__PURE__ */ React.createElement(AdminPanel, null) : /* @__PURE__ */ React.createElement(PilotDashboard, null);
      case "admin":
        return /* @__PURE__ */ React.createElement(AdminPanel, null);
      case "registration":
        return /* @__PURE__ */ React.createElement(StageRegistration, null);
      case "rankings":
        return /* @__PURE__ */ React.createElement(RankingsPage, null);
      default:
        return /* @__PURE__ */ React.createElement(HomePage, null);
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen bg-gray-50" }, /* @__PURE__ */ React.createElement(Navigation, null), renderCurrentView(), currentUser && currentUser.role === "pilot" && /* @__PURE__ */ React.createElement("div", { className: "fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-around py-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("dashboard"),
      className: `flex flex-col items-center p-2 ${currentView === "dashboard" ? "text-red-600" : "text-gray-400"}`
    },
    /* @__PURE__ */ React.createElement(BarChart3, { className: "h-6 w-6" }),
    /* @__PURE__ */ React.createElement("span", { className: "text-xs" }, "Dashboard")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("registration"),
      className: `flex flex-col items-center p-2 ${currentView === "registration" ? "text-red-600" : "text-gray-400"}`
    },
    /* @__PURE__ */ React.createElement(UserPlus, { className: "h-6 w-6" }),
    /* @__PURE__ */ React.createElement("span", { className: "text-xs" }, "Inscrever")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("rankings"),
      className: `flex flex-col items-center p-2 ${currentView === "rankings" ? "text-red-600" : "text-gray-400"}`
    },
    /* @__PURE__ */ React.createElement(Trophy, { className: "h-6 w-6" }),
    /* @__PURE__ */ React.createElement("span", { className: "text-xs" }, "Rankings")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setCurrentView("home"),
      className: `flex flex-col items-center p-2 ${currentView === "home" ? "text-red-600" : "text-gray-400"}`
    },
    /* @__PURE__ */ React.createElement(Calendar, { className: "h-6 w-6" }),
    /* @__PURE__ */ React.createElement("span", { className: "text-xs" }, "Etapas")
  ))));
}
export {
  SMCompetitionApp as default
};
