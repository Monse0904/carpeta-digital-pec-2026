import React, { useState, useRef } from 'react';
import { 
  Users, 
  ShieldAlert, 
  GraduationCap, 
  FileText, 
  Plus, 
  Upload, 
  CheckCircle, 
  Clock, 
  LogOut, 
  Trash2, 
  Eye, 
  Search,
  LayoutDashboard,
  Folder,
  FolderOpen,
  BookOpen,
  CheckSquare,
  AlertCircle,
  Lock,
  Mail,
  Info,
  Layers,
  ChevronRight,
  EyeOff
} from 'lucide-react';

// --- USUARIOS PRECONECTADOS (PRE-BAHADOS) ---
const PRESET_USERS = [
  {
    email: "admin@sompothe.edu.mx",
    password: "admin123",
    name: "Director del Plantel",
    role: "Administrador General",
    avatar: "A"
  },
  {
    email: "luis.anaya@sompothe.edu.mx",
    password: "luis123",
    name: "L.I.A. Luis Anaya Reyna",
    role: "Profesor Responsable",
    avatar: "LA"
  },
  {
    email: "beatriz.tellez@sompothe.edu.mx",
    password: "beatriz123",
    name: "Ing. Beatriz Tellez Salgado",
    role: "Profesor Responsable",
    avatar: "BT"
  },
  {
    email: "veronica.sanchez@sompothe.edu.mx",
    password: "veronica123",
    name: "Mtra. Veronica Sanchez Martinez",
    role: "Profesor Responsable",
    avatar: "VS"
  },
  {
    email: "estudiante@sompothe.edu.mx",
    password: "estudiante123",
    name: "Comunidad Estudiantil",
    role: "Comunidad Estudiantil",
    avatar: "CE"
  }
];

// --- 18 ACTIVIDADES OFICIALES DEL PEC ---
const INITIAL_ACTIVITIES = [
  {
    id: 1,
    folder: "1er Parcial",
    title: "Sistema de información de la campaña",
    description: "Se plantea un sistema para registrar sedes, actividades, responsables, evidencias y evaluación de la Campaña 'Separar hoy, vivir mejor mañana'.",
    evidenceRequired: "Documento e interfaz (visual)",
    subject: "SUBMÓDULO: Implementa bases de datos relacionales en un sistema de información",
    responsible: "L.I.A. Luis Anaya Reyna",
    date: "23 al 26 de marzo de 2026",
    period: "Semana 1",
    status: "Completado",
    evidenceFile: null
  },
  {
    id: 2,
    folder: "1er Parcial",
    title: "Identificación de procesos químicos cotidianos",
    description: "Investigar y analizar los efectos químicos asociados a la acumulación de basura (gases, contaminación, etc.) y su incidencia en la salud pública.",
    evidenceRequired: "Cuadro explicativo de procesos químicos",
    subject: "Reacciones químicas, la conservación de la materia en la formación de nuevas sustancias",
    responsible: "Ing. Beatriz Tellez Salgado",
    date: "26 de marzo de 2026",
    period: "Semana 1",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 3,
    folder: "1er Parcial",
    title: "Diseño de Slogan y Logo Digital",
    description: "Crear la identidad visual del proyecto. Elegir la tipografía a utilizar, diseño del slogan y del logotipo digital. Aplicar principios de la psicología del color.",
    evidenceRequired: "Slogan y logo Digital",
    subject: "Submódulo: Apoya en la realización de una campaña publicitaria",
    responsible: "Mtra. Veronica Sanchez Martinez",
    date: "5 y 6 de marzo de 2026",
    period: "Semana 2",
    status: "Completado",
    evidenceFile: null
  },
  {
    id: 4,
    folder: "1er Parcial",
    title: "Desarrollo del tríptico informativo (Las 3R)",
    description: "Elaborar un tríptico para informar, reflexionar y promover acciones responsables enfocadas en el cuidado del medio ambiente y separación adecuada de residuos.",
    evidenceRequired: "Tríptico físico o digital diseñado",
    subject: "Aporta en la promoción de la conciencia ambiental",
    responsible: "Rosa Cayetano Cruz",
    date: "13 al 26 de marzo de 2026",
    period: "Semana 4",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 5,
    folder: "1er Parcial",
    title: "Investigación documental sobre separación",
    description: "Investigación académica y documental estructurada sobre los métodos de separación de residuos y su impacto comunitario.",
    evidenceRequired: "Documento de investigación completo",
    subject: "Reacciones químicas, la conservación de la materia en la formación de nuevas sustancias",
    responsible: "Ing. Beatriz Tellez Salgado",
    date: "25 al 27 de marzo de 2026",
    period: "Semana 4",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 6,
    folder: "1er Parcial",
    title: "Creación de video para TikTok de difusión",
    description: "Analizar cómo las tecnologías han evolucionado y cómo los estudiantes pueden aplicar el conocimiento histórico y tecnológico para concientizar sobre el manejo de residuos.",
    evidenceRequired: "Video Digital publicado en la plataforma Tik Tok",
    subject: "Conciencia Histórica / Tecnologías",
    responsible: "Mtra. Veronica Sanchez Martinez",
    date: "23 de marzo de 2026",
    period: "Semana 4",
    status: "En Progreso",
    evidenceFile: null
  },
  {
    id: 7,
    folder: "1er Parcial",
    title: "Creación de sketch (Guion literario)",
    description: "Crear un libreto o guion comparando fenómenos locales para comprender la predicción, la sensibilidad ambiental y concientizar a la población.",
    evidenceRequired: "Guion escrito para el sketch",
    subject: "Conciencia Histórica / Matemáticas",
    responsible: "L.D. Victor Javier Martínez",
    date: "23 al 27 de marzo de 2026",
    period: "Semana 4",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 8,
    folder: "1er Parcial",
    title: "Creación de sketch (Puesta en escena)",
    description: "Ensayo general del sketch bilingüe (versión español e inglés) y elaboración de la escenografía física con materiales reciclados para su presentación escolar.",
    evidenceRequired: "Evidencia fotográfica de la presentación del sketch",
    subject: "Inglés",
    responsible: "T. Edith Bartolo Trujillo",
    date: "23 al 27 de marzo de 2026",
    period: "Semana 4",
    status: "En Progreso",
    evidenceFile: null
  },
  {
    id: 9,
    folder: "2do Parcial",
    title: "Herramientas de observación de la campaña",
    description: "Diseñar un formato estandarizado (guía de observación) para monitorear y registrar el éxito de las actividades realizadas.",
    evidenceRequired: "Formato de Guía de observación impreso/digital",
    subject: "Ciencias Sociales",
    responsible: "Rosa Cayetano Cruz",
    date: "27 al 30 de abril de 2026",
    period: "Semana 7",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 10,
    folder: "2do Parcial",
    title: "Carga de datos y control operativo",
    description: "Alimentar el sistema de información con datos recopilados en campo (sedes, fichas, participantes). Programar las operaciones CRUD necesarias.",
    evidenceRequired: "Capturas de pantalla de sentencias SQL (INSERT, UPDATE, DELETE)",
    subject: "SUBMÓDULO: Implementa bases de datos relacionales en un sistema de información",
    responsible: "L.I.A. Luis Anaya Reyna",
    date: "27 al 30 de abril de 2026",
    period: "Semana 7",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 11,
    folder: "2do Parcial",
    title: "Gestión de oficios y relaciones públicas",
    description: "Aplicar técnicas de comunicación asertiva para la gestión con instancias municipales. Elaborar, entregar y dar seguimiento a los oficios de autorización de la campaña.",
    evidenceRequired: "Oficio formal de autorización firmado",
    subject: "Submódulo: Auxilia en la implementación de estrategias de relaciones públicas",
    responsible: "Mtra. Veronica Sanchez Martinez",
    date: "20 al 30 de abril de 2026",
    period: "Semana 7",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 12,
    folder: "2do Parcial",
    title: "Planeación logística de eventos comunitarios",
    description: "Elaborar la planeación de eventos de la campaña en la cabecera: público, programa, mensaje de cierre, layout de espacio y asignación de roles.",
    evidenceRequired: "Documentación de planeación y Layout del evento",
    subject: "Submódulo: Auxilia en la implementación de estrategias de relaciones públicas",
    responsible: "L.C. Jorge Armando Salgado Ocaña",
    date: "4 de mayo de 2026",
    period: "Semana 8",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 13,
    folder: "2do Parcial",
    title: "Formatos promocionales y publicitarios",
    description: "Diseñar materiales publicitarios físicos y digitales. Elaborar el cronograma oficial de difusión y seleccionar canales clave.",
    evidenceRequired: "Formatos promocionales y utilitarios diseñados",
    subject: "Submódulo: Apoya en la realización de una campaña publicitaria",
    responsible: "C. Sergio Sánchez Sanchez",
    date: "13 al 15 de mayo de 2026",
    period: "Semana 10",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 14,
    folder: "2do Parcial",
    title: "Presentación de campaña en Preescolar y Primaria",
    description: "Acudir y presentar la campaña ambiental lúdica ante estudiantes de nivel básico de la cabecera municipal.",
    evidenceRequired: "Reporte de visita y evidencias fotográficas",
    subject: "Docentes del Componente Fundamental",
    responsible: "Docentes del componente fundamental",
    date: "18 al 25 de mayo de 2026",
    period: "Semana 12",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 15,
    folder: "3er Parcial",
    title: "Presentación de campaña en Secundaria y Prepa",
    description: "Impartición de pláticas formativas y demostraciones de separación de basura en planteles de educación media.",
    evidenceRequired: "Minutas y fotografías grupales de la intervención",
    subject: "Docentes del Componente Fundamental",
    responsible: "Docentes del componente fundamental",
    date: "8 al 12 de junio de 2026",
    period: "Semana 14",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 16,
    folder: "3er Parcial",
    title: "Aplicación de instrumento de evaluación final",
    description: "Aplicar encuestas comunitarias sobre hábitos de reciclaje post-campaña para medir el cambio social obtenido.",
    evidenceRequired: "Instrumentos contestados y gráfica de resultados",
    subject: "Ciencias Sociales",
    responsible: "Rosa Cayetano Cruz",
    date: "15 al 26 de junio de 2026",
    period: "Semana 15",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 17,
    folder: "3er Parcial",
    title: "Integración de Base de Datos NoSQL y Reporte",
    description: "Utilizar bases de datos NoSQL para registrar la retroalimentación cualitativa y evidencias multimedia. Consolidar el reporte integral del software.",
    evidenceRequired: "Reporte final del sistema con capturas y conclusiones",
    subject: "SUBMÓDULO: Implementa bases de datos no relacionales en un sistema de información",
    responsible: "L.I.A. Luis Anaya Reyna",
    date: "17 al 26 de junio de 2026",
    period: "Semana 18",
    status: "Pendiente",
    evidenceFile: null
  },
  {
    id: 18,
    folder: "Evaluación Final",
    title: "Presentación final de Proyecto Escolar Comunitario",
    description: "Exposición pública del proyecto terminado y entrega de cuentas sobre la certificación de pueblo con encanto.",
    evidenceRequired: "Presentación final estructurada de evidencias",
    subject: "Docentes del componente fundamental y profesional",
    responsible: "Docentes del componente fundamental",
    date: "01 de julio de 2026",
    period: "Semana 18",
    status: "Pendiente",
    evidenceFile: null
  }
];

const CABINET_FOLDERS = [
  { id: "all", name: "Todos los Expedientes", color: "text-slate-400 fill-slate-500/20" },
  { id: "1er Parcial", name: "1er Parcial (Semana 1-4)", color: "text-amber-500 fill-amber-500/10" },
  { id: "2do Parcial", name: "2do Parcial (Semana 7-12)", color: "text-blue-500 fill-blue-500/10" },
  { id: "3er Parcial", name: "3er Parcial (Semana 14-18)", color: "text-purple-500 fill-purple-500/10" },
  { id: "Evaluación Final", name: "Evaluación Final", color: "text-emerald-500 fill-emerald-500/10" }
];

const PROFESORES_LIST = [
  "L.I.A. Luis Anaya Reyna",
  "Ing. Beatriz Tellez Salgado",
  "T. Edith Bartolo Trujillo",
  "Rosa Cayetano Cruz",
  "Mtra. Veronica Sanchez Martinez",
  "C. Sergio Sánchez Sanchez",
  "L.C. Jorge Armando Salgado Ocaña",
  "L.D. Victor Javier Martínez",
  "Docentes del componente fundamental"
];

export default function App() {
  // --- ESTADOS ---
  const [currentUser, setCurrentUser] = useState(null); // Objeto del usuario logueado
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [activeFolder, setActiveFolder] = useState("all");
  const [searchTerm, setSearchTerm] = useState('');
  const [responsibleFilter, setResponsibleFilter] = useState('Todos');
  const [isFolderTreeOpen, setIsFolderTreeOpen] = useState(true);

  // Estados de Formulario de Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Notificaciones
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // --- CONTROL DE LOGIN ---
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');

    const foundUser = PRESET_USERS.find(
      u => u.email.toLowerCase().trim() === loginEmail.toLowerCase().trim() && 
           u.password === loginPassword
    );

    if (foundUser) {
      setCurrentUser(foundUser);
      setLoginEmail('');
      setLoginPassword('');
      showToast(`🔑 ¡Bienvenido de nuevo, ${foundUser.name}!`);
    } else {
      setLoginError('Credenciales incorrectas. Verifica el correo y la contraseña.');
    }
  };

  // Función para rellenar automáticamente la credencial de prueba
  const handleQuickLogin = (user) => {
    setLoginEmail(user.email);
    setLoginPassword(user.password);
    setLoginError('');
  };

  // --- CONTROL DE ACCIONES DE DATOS ---
  const handleAddActivity = (newActivity) => {
    setActivities([...activities, { ...newActivity, id: Date.now() }]);
    setShowAddModal(false);
    showToast("✅ Actividad agregada exitosamente al expediente.");
  };

  const handleDeleteActivity = (id) => {
    if (confirm("¿Estás seguro de eliminar esta actividad de la carpeta de evidencias?")) {
      setActivities(activities.filter(a => a.id !== id));
      showToast("🗑️ Archivo removido permanentemente.");
    }
  };

  const handleUploadEvidence = (activityId, base64File, updatedStatus) => {
    setActivities(activities.map(act => 
      act.id === activityId 
        ? { ...act, evidenceFile: base64File, status: updatedStatus } 
        : act
    ));
    setShowEvidenceModal(false);
    showToast("📁 Evidencia escolar guardada en el servidor.");
  };

  // --- FILTRADO DE LA CARPETA ---
  const filteredActivities = activities.filter(act => {
    const matchesFolder = activeFolder === 'all' || act.folder === activeFolder;
    const matchesSearch = act.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          act.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.responsible.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesResponsible = responsibleFilter === 'Todos' || act.responsible === responsibleFilter;

    return matchesFolder && matchesSearch && matchesResponsible;
  });

  // Estadísticas del PEC
  const totalAct = activities.length;
  const completedAct = activities.filter(a => a.status === 'Completado').length;
  const progressAct = activities.filter(a => a.status === 'En Progreso').length;
  const pendingAct = activities.filter(a => a.status === 'Pendiente').length;
  const progressPercentage = totalAct > 0 ? Math.round((completedAct / totalAct) * 100) : 0;

  // 1. PANTALLA DE INICIO DE SESIÓN (LOGIN)
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4">
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600"></div>

        <div className="max-w-5xl w-full bg-slate-850 rounded-3xl shadow-2xl overflow-hidden border border-slate-750 flex flex-col lg:flex-row">
          
          {/* Columna Izquierda: Información del Proyecto */}
          <div className="lg:w-1/2 bg-gradient-to-br from-teal-850 to-slate-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
            
            <div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs px-3 py-1 rounded-full inline-flex items-center gap-1.5 font-bold uppercase tracking-wider mb-8">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                Plantel Sompothe — PEC 2026
              </div>

              <h1 className="text-3xl font-black leading-tight">
                Carpeta Digital <br />de Evidencias
              </h1>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Sistema institucional para el resguardo y firmas de las 18 actividades prioritarias del programa <strong className="text-emerald-400">"Separar hoy, vivir mejor mañana"</strong>.
              </p>
            </div>

            {/* Listado de cuentas pre-configuradas para pruebas */}
            <div className="mt-8 bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
              <p className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Info size={14} className="text-emerald-400" />
                Cuentas de Acceso de Prueba (Clic para auto-rellenar):
              </p>
              
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {PRESET_USERS.map((user) => (
                  <button 
                    key={user.email}
                    type="button"
                    onClick={() => handleQuickLogin(user)}
                    className="w-full text-left p-2 bg-slate-800/80 hover:bg-slate-700/60 border border-slate-700/50 rounded-lg transition-all flex items-center justify-between text-[11px] group"
                  >
                    <div>
                      <p className="font-bold text-slate-200 group-hover:text-emerald-300 transition-colors">{user.name}</p>
                      <p className="text-slate-400 text-[10px]">{user.email}</p>
                    </div>
                    <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-[9px] font-semibold">
                      {user.password}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 mt-6">
              <p className="text-[11px] text-slate-500">Manejo de Residuos Sólidos Urbanos en Cabecera Municipal de San José del Rincón.</p>
            </div>
          </div>

          {/* Columna Derecha: Formulario de Login */}
          <div className="lg:w-1/2 p-8 bg-slate-800/95 flex flex-col justify-center">
            <div className="mb-6 text-center lg:text-left">
              <h2 className="text-2xl font-bold text-white">Iniciar Sesión</h2>
              <p className="text-slate-400 text-xs mt-1">Ingresa con tus credenciales institucionales o usa el acceso rápido.</p>
            </div>

            {loginError && (
              <div className="mb-4 p-3 bg-red-950/40 border border-red-800/30 text-red-300 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              
              {/* Correo */}
              <div>
                <label className="block text-slate-400 font-bold mb-1.5 uppercase tracking-wider text-[10px]">Correo Institucional</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input 
                    required
                    type="email" 
                    placeholder="ejemplo@sompothe.edu.mx"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-850 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-slate-400 font-bold mb-1.5 uppercase tracking-wider text-[10px]">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input 
                    required
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-850 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Botón de envío */}
              <button 
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-2.5 rounded-xl hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-950/20 transition-all text-sm uppercase tracking-wider"
              >
                Ingresar al Expediente
              </button>

            </form>
          </div>

        </div>
      </div>
    );
  }

  // 2. VISTA PRINCIPAL DEL SISTEMA (DASHBOARD)
  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col">
      
      {/* NAVBAR */}
      <nav className="bg-slate-850 border-b border-slate-750 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 text-white p-2 rounded-lg shadow-inner">
              <FolderOpen size={20} />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-md text-white flex items-center gap-1.5">
                Archivador PEC 2026
                <span className="text-[10px] bg-slate-700 text-emerald-400 px-2 py-0.5 rounded border border-slate-600">Sompothe</span>
              </h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Manejo de Residuos Cabecera</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Avatar y Datos del Usuario Logueado */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-slate-750 flex items-center justify-center text-xs font-black text-emerald-400 border border-slate-700">
                {currentUser.avatar}
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-200">{currentUser.name}</p>
                <p className="text-[10px] text-emerald-400 font-semibold">{currentUser.role}</p>
              </div>
            </div>

            <button 
              onClick={() => {
                setCurrentUser(null);
                showToast("🚪 Sesión cerrada correctamente.");
              }}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all"
              title="Cerrar Sesión"
            >
              <LogOut size={16} />
            </button>
          </div>

        </div>
      </nav>

      {/* TOAST DE NOTIFICACIONES */}
      {toastMessage && (
        <div className="fixed top-20 right-4 bg-slate-850 border-l-4 border-emerald-500 text-slate-200 p-3 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200 text-xs font-medium">
          {toastMessage}
        </div>
      )}

      {/* CONTENEDOR WORKSPACE */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6">
        
        {/* COLUMNA IZQUIERDA: EXPLORADOR DE CARPETAS */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-slate-850 rounded-2xl border border-slate-700 overflow-hidden sticky top-24">
            
            {/* Encabezado del explorador */}
            <div className="p-4 border-b border-slate-700 bg-slate-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <Layers size={14} className="text-emerald-400" />
                <span>Explorador PEC</span>
              </div>
            </div>

            {/* Árbol de carpetas */}
            {isFolderTreeOpen && (
              <div className="p-3 space-y-1">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider px-2.5 py-1 font-bold">Carpetas por Periodo</div>
                
                {CABINET_FOLDERS.map(folder => {
                  const isActive = activeFolder === folder.id;
                  const count = folder.id === 'all' 
                    ? activities.length 
                    : activities.filter(a => a.folder === folder.id).length;

                  return (
                    <button
                      key={folder.id}
                      onClick={() => setActiveFolder(folder.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${
                        isActive 
                          ? 'bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 font-bold' 
                          : 'text-slate-300 hover:bg-slate-800 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isActive ? (
                          <FolderOpen size={16} className={folder.color} />
                        ) : (
                          <Folder size={16} className={folder.color} />
                        )}
                        <span className="truncate">{folder.name}</span>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-emerald-800/30 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}

                <div className="h-px bg-slate-700 my-3"></div>

                <div className="text-[10px] text-slate-500 uppercase tracking-wider px-2.5 py-1 font-bold">Filtro por Docente</div>
                <div className="px-2">
                  <select 
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    value={responsibleFilter}
                    onChange={(e) => setResponsibleFilter(e.target.value)}
                  >
                    <option value="Todos">📂 Todos los Docentes</option>
                    {PROFESORES_LIST.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Caja de avance del expediente */}
            <div className="p-4 border-t border-slate-750 bg-slate-800/20 text-xs space-y-2">
              <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                <span>Avance del Expediente</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-1.5" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <div className="pt-2 flex justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1" title="Completadas"><CheckCircle size={12} className="text-emerald-400" /> {completedAct}</span>
                <span className="flex items-center gap-1" title="En Progreso"><Clock size={12} className="text-amber-400" /> {progressAct}</span>
                <span className="flex items-center gap-1" title="Pendientes"><FileText size={12} className="text-slate-400" /> {pendingAct}</span>
              </div>
            </div>

          </div>
        </aside>

        {/* COLUMNA DERECHA: CARPETA CON EXPEDIENTES */}
        <section className="flex-grow space-y-6">
          
          <div className="bg-slate-850 rounded-2xl border border-slate-750 overflow-hidden shadow-2xl relative">
            
            {/* Pestaña superior Manila Folder */}
            <div className="flex bg-slate-900 border-b border-slate-750">
              <div className="bg-slate-850 text-slate-100 px-6 py-2.5 rounded-t-xl border-t border-r border-l border-slate-750 font-bold text-xs flex items-center gap-2 -mb-px ml-4 relative z-10">
                <FolderOpen size={14} className="text-amber-500" />
                <span>EXPEDIENTE: {CABINET_FOLDERS.find(f => f.id === activeFolder)?.name}</span>
              </div>
              <div className="flex-grow border-b border-slate-750"></div>
            </div>

            {/* Contenido interior de la Carpeta */}
            <div className="p-6">
              
              {/* Información y Búsqueda */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-slate-750">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                    <span>Módulo de Control y Firmas</span>
                    {currentUser.role === "Administrador General" && (
                      <span className="text-[10px] bg-purple-900/40 border border-purple-500/30 text-purple-400 px-2 py-0.5 rounded-full uppercase">Editor Admin</span>
                    )}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Sube, revisa e integra archivos comprobatorios al expediente del PEC.</p>
                </div>

                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <div className="relative flex-grow sm:flex-grow-0 sm:w-60">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                    <input 
                      type="text" 
                      placeholder="Buscar por meta, asignatura..." 
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  {currentUser.role === "Administrador General" && (
                    <button 
                      onClick={() => setShowAddModal(true)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1 transition-all"
                    >
                      <Plus size={14} />
                      Archivar Nueva
                    </button>
                  )}
                </div>
              </div>

              {/* Lista de expedientes (Fichas) */}
              <div className="space-y-4">
                {filteredActivities.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-xl">
                    <AlertCircle size={36} className="text-slate-600 mx-auto mb-2" />
                    <p className="text-slate-400 text-xs font-semibold">No hay expedientes archivados en este segmento.</p>
                  </div>
                ) : (
                  filteredActivities.map(act => {
                    // El docente logueado solo puede subir evidencia a las tareas donde figura como responsable
                    const hasWritePermission = currentUser.role === "Administrador General" || 
                                               (currentUser.role === "Profesor Responsable" && currentUser.name === act.responsible);
                    
                    return (
                      <div 
                        key={act.id} 
                        className="bg-slate-800/40 hover:bg-slate-800 border border-slate-750 rounded-xl p-4 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        {/* Detalles de la Ficha */}
                        <div className="space-y-2 md:max-w-2xl">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[9px] bg-slate-700 text-slate-300 font-bold px-2 py-0.5 rounded border border-slate-600">
                              {act.folder}
                            </span>
                            <span className="text-[9px] bg-emerald-950 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-900/30 flex items-center gap-1">
                              <BookOpen size={10} />
                              {act.period}
                            </span>
                            <span className="text-slate-500 text-[11px] font-medium">• {act.date}</span>
                          </div>

                          <div>
                            <h3 className="text-sm font-bold text-slate-100">{act.title}</h3>
                            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{act.description}</p>
                          </div>

                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 pt-1">
                            <span className="text-[11px] text-slate-400 flex items-center gap-1">
                              <GraduationCap size={12} className="text-teal-400" />
                              <strong className="text-slate-300">Responsable:</strong> {act.responsible}
                            </span>
                            <span className="text-[11px] text-slate-400 flex items-center gap-1">
                              <CheckSquare size={12} className="text-amber-500" />
                              <strong className="text-slate-300">Evidencia:</strong> {act.evidenceRequired}
                            </span>
                          </div>

                          <div className="text-[10px] text-indigo-300/80 font-medium bg-indigo-950/20 px-2 py-1 rounded inline-block">
                            📚 {act.subject}
                          </div>
                        </div>

                        {/* Botones de control y estado de evidencia */}
                        <div className="flex items-center gap-2.5 self-end md:self-auto">
                          
                          <div className="mr-2">
                            <StatusBadge status={act.status} />
                          </div>

                          {act.evidenceFile ? (
                            <button
                              onClick={() => { setSelectedActivity(act); setShowEvidenceModal(true); }}
                              className="px-2.5 py-1.5 bg-blue-900/20 hover:bg-blue-900/40 text-blue-400 border border-blue-800/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
                            >
                              <Eye size={12} />
                              Ver Documento
                            </button>
                          ) : (
                            hasWritePermission ? (
                              <button
                                onClick={() => { setSelectedActivity(act); setShowEvidenceModal(true); }}
                                className="px-2.5 py-1.5 bg-emerald-950 hover:bg-emerald-900/50 text-emerald-400 border border-emerald-800/40 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all animate-pulse"
                              >
                                <Upload size={12} />
                                Subir Evidencia
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-500 italic">No entregado</span>
                            )
                          )}

                          {currentUser.role === "Administrador General" && (
                            <button
                              onClick={() => handleDeleteActivity(act.id)}
                              className="p-1.5 bg-red-950/20 hover:bg-red-900/50 text-red-400 border border-red-950 rounded-lg transition-all"
                              title="Remover de carpeta"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}

                        </div>
                      </div>
                    );
                  })
                )}
              </div>

            </div>
          </div>

          {/* NOTA METODOLÓGICA */}
          <div className="bg-slate-850 p-4 rounded-xl border border-slate-750 flex gap-3 text-xs text-slate-400">
            <Info size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-300">Certificación "Pueblo con Encanto":</strong> El resguardo físico y digital de estas carpetas es un requisito indispensable para demostrar la participación coordinada del Plantel Sompothe y el Ayuntamiento Municipal de San José del Rincón en la concientización del cuidado de áreas verdes y manejo responsable de la basura.
            </div>
          </div>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 mt-12">
        <p className="font-bold text-slate-400">PEC — "Separar hoy, vivir mejor mañana"</p>
        <p className="mt-1">Plantel Sompothe, San José del Rincón • Ciclo Escolar 2026</p>
      </footer>

      {/* MODAL: ARCHIVAR NUEVA ACTIVIDAD */}
      {showAddModal && (
        <AddActivityModal 
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddActivity}
          profesores={PROFESORES_LIST}
          folders={CABINET_FOLDERS.filter(f => f.id !== 'all')}
        />
      )}

      {/* MODAL: VER/SUBIR EVIDENCIA */}
      {showEvidenceModal && selectedActivity && (
        <EvidenceModal 
          activity={selectedActivity}
          onClose={() => { setShowEvidenceModal(false); setSelectedActivity(null); }}
          onSave={handleUploadEvidence}
          canEdit={currentUser.role === "Administrador General" || (currentUser.role === "Profesor Responsable" && currentUser.name === selectedActivity.responsible)}
        />
      )}

    </div>
  );
}

// --- SUBCOMPONENTES AUXILIARES ---

function StatusBadge({ status }) {
  const styles = {
    'Pendiente': 'bg-slate-850 text-slate-400 border-slate-700',
    'En Progreso': 'bg-amber-950 text-amber-400 border-amber-900/30',
    'Completado': 'bg-emerald-950 text-emerald-400 border-emerald-900/30'
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${styles[status]} whitespace-nowrap inline-flex items-center gap-1`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Completado' ? 'bg-emerald-400' : status === 'En Progreso' ? 'bg-amber-400' : 'bg-slate-400'}`}></span>
      {status}
    </span>
  );
}

function AddActivityModal({ onClose, onAdd, profesores, folders }) {
  const [formData, setFormData] = useState({
    folder: '1er Parcial',
    title: '',
    description: '',
    subject: '',
    evidenceRequired: '',
    responsible: '',
    date: '',
    period: 'Semana Extra',
    status: 'Pendiente',
    evidenceFile: null
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-850 rounded-2xl border border-slate-700 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-5 py-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center text-slate-100">
          <div>
            <h3 className="font-bold text-sm">Archivar Nueva Meta en el PEC</h3>
            <p className="text-[10px] text-slate-400">Inserta un nuevo expediente de actividad en la carpeta seleccionada.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs text-slate-300">
          
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Destino: Carpeta Parcial</label>
              <select 
                required
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs focus:ring-1 focus:ring-emerald-500 text-slate-200"
                value={formData.folder}
                onChange={e => setFormData({...formData, folder: e.target.value})}
              >
                {folders.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Periodo Escolar</label>
              <input 
                required 
                type="text" 
                placeholder="Ej. Semana 5, Semana 9" 
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200"
                value={formData.period}
                onChange={e => setFormData({...formData, period: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nombre de la Actividad / Tarea</label>
            <input 
              required 
              type="text" 
              placeholder="Ej. Taller práctico de separación de residuos sólidos" 
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Descripción Detallada</label>
            <textarea 
              required 
              rows="2" 
              placeholder="Describe las metas de aprendizaje y cómo participan los estudiantes..." 
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Evidencia Solicitada</label>
              <input 
                required 
                type="text" 
                placeholder="Ej. Registro fotográfico / Tríptico" 
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
                value={formData.evidenceRequired}
                onChange={e => setFormData({...formData, evidenceRequired: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Fechas de Entrega</label>
              <input 
                required 
                type="text" 
                placeholder="Ej. 13 de mayo de 2026" 
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Submódulo / Asignatura del Componente</label>
            <input 
              required 
              type="text" 
              placeholder="Ej. Química, Submódulo 1..." 
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
              value={formData.subject}
              onChange={e => setFormData({...formData, subject: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Docente Responsable</label>
            <select 
              required 
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200"
              value={formData.responsible}
              onChange={e => setFormData({...formData, responsible: e.target.value})}
            >
              <option value="" disabled>Selecciona el profesor encargado...</option>
              {profesores.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="pt-4 border-t border-slate-700 flex justify-end gap-2 text-xs">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300 font-semibold"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-emerald-600 rounded-lg font-bold text-white shadow-md hover:bg-emerald-700"
            >
              Archivar Meta
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

function EvidenceModal({ activity, onClose, onSave, canEdit }) {
  const [fileBase64, setFileBase64] = useState(activity.evidenceFile);
  const [status, setStatus] = useState(activity.status);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFileBase64(reader.result);
        if (status === 'Pendiente') setStatus('En Progreso');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-850 rounded-2xl border border-slate-700 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-slate-300">
        <div className="px-5 py-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-white">Visualizador de Expediente PEC</h3>
            <p className="text-[10px] text-slate-400">Carga de evidencias firmadas y estatus de meta.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
        </div>

        <div className="p-5 space-y-4 text-xs">
          
          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-750">
            <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-bold">{activity.folder}</span>
            <h4 className="font-bold text-slate-100 text-sm mt-1.5">{activity.title}</h4>
            <p className="text-[11px] text-slate-400 mt-1">Responsable: {activity.responsible}</p>
            
            <div className="mt-3 pt-3 border-t border-slate-800 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Compromiso de entrega:</span>
              <p className="text-slate-200">{activity.evidenceRequired}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Estatus del Entregable</label>
              <select 
                disabled={!canEdit}
                value={status} 
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
              >
                <option value="Pendiente">Pendiente</option>
                <option value="En Progreso">En Progreso</option>
                <option value="Completado">Completado</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Evidencia Resguardada (Imagen / PDF)</label>
              
              {fileBase64 ? (
                <div className="border border-slate-700 rounded-xl p-2 bg-slate-900 relative group overflow-hidden">
                  {fileBase64.startsWith('data:image') ? (
                    <img src={fileBase64} alt="Evidencia escolar" className="w-full h-44 object-cover rounded-lg" />
                  ) : (
                    <div className="w-full h-44 flex flex-col items-center justify-center bg-slate-850 rounded-lg border border-slate-750">
                      <FileText size={40} className="text-emerald-400" />
                      <span className="mt-1.5 text-xs text-slate-300 font-bold">Documento Escolar Adjunto</span>
                      <span className="text-[10px] text-slate-500">Formato temporal Base64</span>
                    </div>
                  )}

                  {canEdit && (
                    <button 
                      onClick={() => setFileBase64(null)}
                      className="absolute top-3 right-3 bg-red-600/90 text-white p-1.5 rounded-full shadow hover:bg-red-700"
                      title="Eliminar evidencia"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              ) : (
                <div 
                  onClick={() => canEdit && fileInputRef.current?.click()}
                  className={`border-2 border-dashed border-slate-700 rounded-xl p-8 text-center flex flex-col items-center justify-center transition-all ${
                    canEdit ? 'cursor-pointer hover:bg-slate-800 hover:border-emerald-500' : 'opacity-40'
                  }`}
                >
                  <Upload size={28} className="text-slate-500 mb-1" />
                  <p className="font-bold text-slate-300 text-xs">
                    {canEdit ? "Presiona para cargar evidencia digital" : "Sin evidencias cargadas"}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Captura del entregable (Formatos aceptados: Imagen, PDF)</p>
                  
                  <input 
                    type="file" 
                    className="hidden" 
                    ref={fileInputRef} 
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700 flex justify-end gap-2 text-xs">
            <button onClick={onClose} className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300 font-semibold">
              Cerrar
            </button>
            {canEdit && (
              <button 
                onClick={() => onSave(activity.id, fileBase64, status)}
                className="px-4 py-2 bg-emerald-600 rounded-lg font-bold text-white shadow"
              >
                Guardar Expediente
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}