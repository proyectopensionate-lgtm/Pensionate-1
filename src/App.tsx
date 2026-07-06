/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  TrendingUp, 
  Heart, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  FileText, 
  Calculator, 
  Award, 
  Lock, 
  RefreshCw, 
  ArrowRight, 
  Coins, 
  HelpCircle,
  Building,
  UserCheck,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Type declarations for our dynamic calculation plan
interface PlanDetails {
  id: string;
  name: string;
  plazo: string;
  calcReturn: (aportacion: number) => string;
  calcTotalContributed: (aportacion: number) => number;
  calcTotalGain: (aportacion: number) => number;
  nota: string;
  extra?: string;
}

export default function App() {
  // Navigation & UI States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Simulator States
  const [aportacion, setAportacion] = useState<number>(2000);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('basico');

  // Lead Form States
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Track scrolling to highlight navigation section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'quienes-somos', 'calculadora', 'ventajas', 'faq', 'contacto'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulator Plans Definition (Strict adherence to user's specified formulas)
  const plans: Record<string, PlanDetails> = {
    basico: {
      id: 'basico',
      name: 'Plan Básico',
      plazo: '60 meses (Aportando únicamente los primeros 36 meses del contrato).',
      calcTotalContributed: (A) => A * 36,
      calcTotalGain: (A) => (A * 75) - (A * 36),
      calcReturn: (A) => `Monto garantizado al finalizar de: $${(A * 75).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN en una sola exhibición.`,
      nota: 'Ideal para metas de mediano plazo sin plazos forzosos absolutos.'
    },
    plan5x5: {
      id: 'plan5x5',
      name: 'Plan 5x5',
      plazo: '60 meses de acumulación (5 años).',
      calcTotalContributed: (A) => A * 60,
      calcTotalGain: (A) => ((A * 2) * 60) - (A * 60),
      calcReturn: (A) => `Recibirás $${(A * 2).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN mensuales durante los siguientes 60 meses adicionales (el doble de tu aportación mensual).`,
      nota: 'Una pensión temprana y planificada para disfrutar al máximo.'
    },
    vitalicio: {
      id: 'vitalicio',
      name: 'Plan Vitalicio',
      plazo: '120 meses de aportación (10 años).',
      calcTotalContributed: (A) => A * 120,
      calcTotalGain: (A) => (A * 500) - (A * 120), // Gain based on Option 1 lump sum for simple display
      calcReturn: (A) => `Cuentas con 2 opciones de cobro al finalizar:\n\n• Opción 1: Recibir $${(A * 500).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN en una sola exhibición.\n\n• Opción 2: Recibir una renta mensual garantizada de por vida de $${(A * 4).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN.`,
      nota: 'Protección integral para ti y tus beneficiarios.'
    },
    retiro: {
      id: 'retiro',
      name: 'Plan Retiro Seguro',
      plazo: '180 meses de aportación estratégica.',
      calcTotalContributed: (A) => A * 180,
      calcTotalGain: (A) => (A * 5000 + 15000 + 50000) - (A * 180),
      calcReturn: (A) => `Monto garantizado al finalizar de: $${(A * 5000).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN en una sola exhibición.`,
      nota: 'Protección absoluta optimizada para un retiro dorado.',
      extra: 'Recibirás además 2 bonos en el camino: $15,000.00 MXN en el mes 13 y $50,000.00 MXN en el mes 36.'
    }
  };

  const activePlan = plans[selectedPlanId];

  // Form submit handler with custom feedback & comments on Firestore/SMTP integration
  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated network delay to show polished loading states
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);

      /**
       * =========================================================================
       * 🛠️ INTEGRACIÓN DE FIREBASE FIRESTORE & ENVIOS AUTOMÁTICOS
       * =========================================================================
       * 
       * 1. ¿DÓNDE CONECTAR LA INSERCIÓN A FIREBASE FIRESTORE?
       *    Aquí, en el evento 'submit', en lugar de usar un setTimeout simulado,
       *    puedes usar la SDK de Firestore directamente en el cliente (de forma segura)
       *    o mandar un fetch a tu servidor Express (/api/prospectos) que actúe como proxy:
       * 
       *    Ejemplo de código Frontend (Client-side):
       *    -----------------------------------------
       *    import { db } from './firebaseConfig';
       *    import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
       * 
       *    await addDoc(collection(db, 'prospectos'), {
       *      nombreCompleto: nombreCompleto,
       *      correo: correo,
       *      telefono: telefono,
       *      aportacionEstimada: aportacion,
       *      planInteres: activePlan.name,
       *      creadoEl: serverTimestamp()
       *    });
       * 
       * 2. ¿DÓNDE CONFIGURAR FIREBASE CLOUD FUNCTIONS / EXTENSIONES PARA SMTP?
       *    Para enviar correos SMTP automatizados (por ejemplo, notificar al asesor
       *    o enviar un correo de bienvenida con su cotización al cliente), tienes 2 opciones:
       * 
       *    Opción A: Extensión oficial de Firebase "Trigger Email" (firestore-send-email)
       *       - Instalas la extensión desde Firebase Extensions Console.
       *       - Configuras tus credenciales SMTP (como Sendgrid, Mailgun o Gmail) en los parámetros.
       *       - Configuras la extensión para que escuche la colección 'prospectos' o una subcolección dedicada 'mail'.
       *       - Al insertar el prospecto, guardas un documento en la colección de correos:
       *         await addDoc(collection(db, 'mail'), {
       *           to: correo,
       *           message: {
       *             subject: '¡Gracias por tu interés en PENSIÓNATE!',
       *             html: `Hola ${nombreCompleto}, tu cotización del ${activePlan.name} para una aportación de $${aportacion} MXN ha sido recibida...`
       *           }
       *         });
       * 
       *    Opción B: Firebase Cloud Functions (v2)
       *       - Creas una función que se ejecute cuando se crea un nuevo documento en 'prospectos':
       *         
       *         exports.onProspectoCreated = onDocumentCreated("prospectos/{prospectoId}", async (event) => {
       *           const data = event.data.data();
       *           const nodemailer = require('nodemailer');
       *           
       *           // Configurar transportador SMTP
       *           const transporter = nodemailer.createTransport({
       *             host: "smtp.tuservidor.com",
       *             port: 587,
       *             auth: { user: "usuario", pass: "contraseña" }
       *           });
       * 
       *           // Enviar email al cliente o al equipo de ventas
       *           await transporter.sendMail({
       *             from: '"PENSIÓNATE" <contacto@pensionate.mx>',
       *             to: data.correo,
       *             subject: 'Confirmación de Asesoría Gratuita - PENSIÓNATE',
       *             text: `Hola ${data.nombreCompleto}...`
       *           });
       *         });
       * =========================================================================
       */
      console.log('--- NUEVO PROSPECTO CAPTURADO PARA PENSIÓNATE ---');
      console.log('Nombre Completo:', nombreCompleto);
      console.log('Correo Electrónico:', correo);
      console.log('Número de Teléfono:', telefono);
      console.log('Aportación Mensual de Interés:', `$${aportacion} MXN`);
      console.log('Plan Elegido:', activePlan.name);
      console.log('Plazo Seleccionado:', activePlan.plazo);
      console.log('Siguiente paso técnico: Insertar en Firestore en la colección "prospectos" y gatillar Trigger Email.');
    }, 1200);
  };

  const handleResetForm = () => {
    setNombreCompleto('');
    setCorreo('');
    setTelefono('');
    setFormSubmitted(false);
  };

  // Smooth scroll handler
  const scrollToId = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // FAQ list (Strictly matching user's requested 4 questions and answers)
  const faqs = [
    {
      q: "¿Es seguro mi dinero en PENSIÓNATE?",
      a: "Totalmente. El programa opera mediante estructuras de fondos blindadas y diversificadas, diseñadas específicamente para mitigar riesgos y garantizar rendimientos estables que superen la inflación a largo plazo."
    },
    {
      q: "¿Qué pasa si quiero retirar mi dinero antes de tiempo?",
      a: "No contamos con plazos forzosos estrictos de retención. Si decides cancelar anticipadamente tu plan por cualquier emergencia, se te devolverá el capital acumulado neto menos una penalización del 30% por concepto de gastos administrativos e inversiones vigentes."
    },
    {
      q: "¿Puedo aportar más del monto mínimo establecido?",
      a: "Sí, por supuesto. El monto base de inicio para cualquiera de los planes es de $2,000.00 mensuales, pero podemos estructurar y diseñar una estrategia de aportación completamente personalizada según tus capacidades y objetivos financieros."
    },
    {
      q: "¿Cómo puedo consultar el crecimiento de mi fondo?",
      a: "De forma mensual, se generará y enviará a tu correo electrónico registrado un Estado de Cuenta detallado y transparente en donde podrás revisar cada una de tus aportaciones, los rendimientos devengados y el progreso hacia tu meta final."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb]">
      {/* ==================== 🧭 HEADER FIXED & STICKY ==================== */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 h-16 flex items-center justify-between shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo Left */}
            <div 
              onClick={() => scrollToId('inicio')} 
              className="flex items-center space-x-3 cursor-pointer group"
              id="header-logo"
            >
              <div className="w-8 h-8 bg-[#0d2c40] rounded flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
                <Shield className="h-4.5 w-4.5 text-[#dfa12b] stroke-[2.5]" />
              </div>
              <span className="font-display text-2xl font-black tracking-tighter text-[#0d2c40] flex items-center">
                PENSIÓN<span className="text-[#dfa12b]">ATE</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
              <button 
                onClick={() => scrollToId('inicio')}
                className={`font-semibold text-sm transition-all duration-200 ${
                  activeSection === 'inicio' 
                    ? 'text-[#0d2c40] border-b-2 border-[#dfa12b] pb-1' 
                    : 'text-slate-500 hover:text-[#0d2c40]'
                }`}
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToId('quienes-somos')}
                className={`font-semibold text-sm transition-all duration-200 ${
                  activeSection === 'quienes-somos' 
                    ? 'text-[#0d2c40] border-b-2 border-[#dfa12b] pb-1' 
                    : 'text-slate-500 hover:text-[#0d2c40]'
                }`}
              >
                Quiénes Somos
              </button>
              <button 
                onClick={() => scrollToId('calculadora')}
                className={`font-semibold text-sm transition-all duration-200 ${
                  activeSection === 'calculadora' 
                    ? 'text-[#0d2c40] border-b-2 border-[#dfa12b] pb-1' 
                    : 'text-slate-500 hover:text-[#0d2c40]'
                }`}
              >
                Simulador Financiero
              </button>
              <button 
                onClick={() => scrollToId('faq')}
                className={`font-semibold text-sm transition-all duration-200 ${
                  activeSection === 'faq' 
                    ? 'text-[#0d2c40] border-b-2 border-[#dfa12b] pb-1' 
                    : 'text-slate-500 hover:text-[#0d2c40]'
                }`}
              >
                Preguntas Frecuentes
              </button>
              <button 
                onClick={() => scrollToId('contacto')}
                className="bg-[#0d2c40] text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-[#1a445e] transition-all"
              >
                Contacto
              </button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0d2c40] hover:bg-slate-100 focus:outline-none transition-colors"
                id="mobile-menu-btn"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white border-t border-slate-200 absolute top-16 left-0 w-full z-50 shadow-lg"
              id="mobile-nav-panel"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 shadow-inner">
                <button
                  onClick={() => scrollToId('inicio')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-base transition-colors ${
                    activeSection === 'inicio' ? 'bg-slate-100 text-[#0d2c40]' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Inicio
                </button>
                <button
                  onClick={() => scrollToId('quienes-somos')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-base transition-colors ${
                    activeSection === 'quienes-somos' ? 'bg-slate-100 text-[#0d2c40]' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Quiénes Somos
                </button>
                <button
                  onClick={() => scrollToId('calculadora')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-base transition-colors ${
                    activeSection === 'calculadora' ? 'bg-slate-100 text-[#0d2c40]' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Simulador Financiero
                </button>
                <button
                  onClick={() => scrollToId('faq')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-base transition-colors ${
                    activeSection === 'faq' ? 'bg-slate-100 text-[#0d2c40]' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Preguntas Frecuentes
                </button>
                <button
                  onClick={() => scrollToId('contacto')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-base transition-colors ${
                    activeSection === 'contacto' ? 'bg-[#0d2c40] text-white' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Contacto
                </button>
                <div className="pt-4 px-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-slate-400 text-xs">Atención Prioritaria:</div>
                  <a href="tel:2282199452" className="flex items-center gap-1.5 text-[#0d2c40] font-bold text-sm">
                    <Phone className="h-4 w-4 text-[#dfa12b]" />
                    228 219 9452
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== 🏠 MAIN LAYOUT ==================== */}
      <main className="flex-grow">
        
        {/* ==================== 1. HERO BLOCK & CONVERSION FORM ==================== */}
        <section 
          id="inicio" 
          className="relative bg-white pt-12 pb-24 md:pt-20 md:pb-28 border-b border-slate-100 overflow-hidden flex items-center"
        >
          {/* Faint elegant glow assets */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#dfa12b]/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0d2c40]/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column: Vision & Trust Text */}
              <div className="lg:col-span-7 space-y-6 md:space-y-8" id="hero-text-container">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200/60 rounded-full shadow-inner">
                  <Sparkles className="h-4 w-4 text-[#dfa12b]" />
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Tu Retiro Seguro y Garantizado</span>
                </div>
                
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0d2c40] leading-tight">
                  Tu futuro financiero no depende de los demás, <span className="text-[#dfa12b] bg-gradient-to-r from-[#dfa12b] to-[#c98e1e] bg-clip-text text-transparent">empieza a construirlo hoy.</span>
                </h1>
                
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                  <strong className="text-[#0d2c40] font-semibold">PENSIÓNATE</strong> es un exclusivo programa de fondos de ahorro para el retiro diseñado para acumular capital de forma segura durante tu vida laboral activa. Haz crecer tus recursos y genera ingresos pasivos que te garanticen una vejez con la calidad de vida que mereces.
                </p>

                {/* Micro metrics underneath */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200" id="hero-mini-metrics">
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-[#0d2c40] font-display">+10 Años</div>
                    <div className="text-xs text-slate-500 font-medium">Trayectoria Sólida</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-[#dfa12b] font-display">100%</div>
                    <div className="text-xs text-slate-500 font-medium">Capital Respaldado</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-[#0d2c40] font-display">60 días</div>
                    <div className="text-xs text-slate-500 font-medium">Migración Flexible</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Conversion Card */}
              <div className="lg:col-span-5" id="hero-form-container">
                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200/80 text-slate-800 relative">
                  <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-[#dfa12b] text-[#0d2c40] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    Sin Costo
                  </div>

                  <AnimatePresence mode="wait">
                    {!formSubmitted ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0d2c40] tracking-tight mb-2 flex items-center gap-2">
                          <span className="w-1.5 h-6 bg-[#dfa12b] inline-block rounded-full"></span>
                          Recibe asesoría personalizada
                        </h3>
                        <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
                          Nuestros asesores financieros diseñarán el plan idóneo para tus objetivos.
                        </p>

                        <form onSubmit={handleSubmitLead} className="space-y-4" id="lead-form">
                          <div>
                            <label htmlFor="nombreCompleto" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Nombre Completo *
                            </label>
                            <input
                              type="text"
                              id="nombreCompleto"
                              required
                              value={nombreCompleto}
                              onChange={(e) => setNombreCompleto(e.target.value)}
                              placeholder="Ej. Juan Pérez López"
                              className="w-full px-3 py-2 sm:py-2.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#dfa12b] focus:border-[#dfa12b] transition-all"
                            />
                          </div>

                          <div>
                            <label htmlFor="correo" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Correo Electrónico *
                            </label>
                            <input
                              type="email"
                              id="correo"
                              required
                              value={correo}
                              onChange={(e) => setCorreo(e.target.value)}
                              placeholder="ejemplo@correo.com"
                              className="w-full px-3 py-2 sm:py-2.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#dfa12b] focus:border-[#dfa12b] transition-all"
                            />
                          </div>

                          <div>
                            <label htmlFor="telefono" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Número de Teléfono *
                            </label>
                            <input
                              type="tel"
                              id="telefono"
                              required
                              value={telefono}
                              onChange={(e) => setTelefono(e.target.value)}
                              placeholder="Ej. 228 123 4567"
                              className="w-full px-3 py-2 sm:py-2.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#dfa12b] focus:border-[#dfa12b] transition-all"
                            />
                          </div>

                          <div className="pt-2">
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full bg-[#dfa12b] text-[#0d2c40] font-bold text-xs uppercase py-3.5 rounded hover:brightness-110 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                              id="submit-lead-btn"
                            >
                              {isSubmitting ? (
                                <>
                                  <RefreshCw className="h-4 w-4 animate-spin" />
                                  Procesando Datos...
                                </>
                              ) : (
                                <>
                                  Enviar mis datos
                                  <ArrowRight className="h-4 w-4" />
                                </>
                              )}
                            </button>
                          </div>

                          <div className="text-center pt-3 border-t border-slate-100">
                            <p className="text-[10px] text-slate-400 leading-normal italic">
                              Tus datos están protegidos bajo nuestro Aviso de Privacidad.
                            </p>
                          </div>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-8 space-y-6"
                      >
                        <div className="mx-auto bg-green-50 w-16 h-16 rounded-full flex items-center justify-center text-green-500 border border-green-100 shadow-sm">
                          <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-display text-2xl font-bold text-[#0d2c40]">
                            ¡Solicitud Recibida con Éxito!
                          </h3>
                          <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                            Gracias, <strong className="text-slate-800 font-semibold">{nombreCompleto}</strong>. Un especialista en retiro prioritario se pondrá en contacto contigo al número <strong className="text-slate-800 font-semibold">{telefono}</strong> o correo <strong className="text-slate-800 font-semibold">{correo}</strong> en menos de 24 horas hábiles.
                          </p>
                        </div>

                        <div className="bg-[#f7f9fb] rounded-xl p-4 text-left border border-slate-200/80 max-w-md mx-auto space-y-2.5">
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pre-registro del Simulador:</div>
                          <div className="text-xs text-slate-700 grid grid-cols-2 gap-y-1">
                            <span>Plan de Interés:</span> <span className="font-semibold text-right text-slate-900">{activePlan.name}</span>
                            <span>Aportación Mensual:</span> <span className="font-semibold text-right text-emerald-600">${aportacion.toLocaleString('es-MX')} MXN</span>
                            <span>Plazo Estimado:</span> <span className="font-semibold text-right text-slate-900">{activePlan.plazo.split('(')[0]}</span>
                          </div>
                        </div>

                        <button
                          onClick={handleResetForm}
                          className="text-xs font-semibold text-slate-500 hover:text-[#0d2c40] underline underline-offset-4 transition-colors focus:outline-none"
                        >
                          Realizar otra cotización para un familiar
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==================== 2. INTRODUCCIÓN AL PROGRAMA ==================== */}
        <section className="py-20 bg-[#f7f9fb] border-b border-slate-200/60" id="quienes-somos">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header Content Section */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="quienes-somos-header">
              <span className="text-xs font-bold uppercase tracking-widest text-[#dfa12b] bg-[#dfa12b]/10 px-3 py-1 rounded-full">
                ¿Quiénes Somos?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d2c40] tracking-tight">
                Respaldando el mañana de las familias mexicanas
              </h2>
              <div className="h-1 w-20 bg-[#dfa12b] mx-auto rounded-full"></div>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
                En <strong className="text-[#0d2c40] font-semibold">PENSIÓNATE</strong> somos un equipo de profesionales en soluciones financieras y gestión de fondos para el retiro con más de una década de experiencia. Nacimos con la firme misión de transformar la cultura del ahorro y ofrecer alternativas seguras, transparentes y de alto rendimiento que superen a la banca tradicional. Creemos que una vejez digna no es un lujo, sino el resultado de una estrategia inteligente construida en el presente. Operamos bajo estrictas normativas de seguridad para garantizar que cada peso invertido trabaje exclusivamente para asegurar tu bienestar financiero futuro.
              </p>
            </div>

            {/* Three Pillars Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4" id="pillars-container">
              
              {/* Pillar 1: Seguridad Absoluta */}
              <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#0d2c40]/5 group-hover:bg-[#0d2c40] flex items-center justify-center text-[#0d2c40] group-hover:text-white transition-all duration-300">
                    <Shield className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0d2c40]">
                    Seguridad Absoluta
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Capital respaldado con un esquema financiero sólido y diversificado para garantizar que tu dinero esté blindado en cualquier escenario económico.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center text-xs font-bold text-[#dfa12b] group-hover:text-[#c98e1e] transition-colors gap-1.5">
                  Protección Contractual <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>

              {/* Pillar 2: Crecimiento Exponencial */}
              <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#0d2c40]/5 group-hover:bg-[#0d2c40] flex items-center justify-center text-[#0d2c40] group-hover:text-white transition-all duration-300">
                    <TrendingUp className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0d2c40]">
                    Crecimiento Exponencial
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Rendimientos diseñados específicamente para superar la inflación a largo plazo, aplicando interés compuesto de alto impacto estratégico.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center text-xs font-bold text-[#dfa12b] group-hover:text-[#c98e1e] transition-colors gap-1.5">
                  Tasa Dinámica <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>

              {/* Pillar 3: Tranquilidad Familiar */}
              <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#0d2c40]/5 group-hover:bg-[#0d2c40] flex items-center justify-center text-[#0d2c40] group-hover:text-white transition-all duration-300">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0d2c40]">
                    Tranquilidad Familiar
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Tu esfuerzo se traduce en bienestar de por vida. Diseñamos estructuras heredables para proteger el patrimonio y futuro de tus seres queridos.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center text-xs font-bold text-[#dfa12b] group-hover:text-[#c98e1e] transition-colors gap-1.5">
                  Herencia Blindada <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==================== 3. CALCULADORA INTERACTIVA DE INVERSIÓN (SIMULADOR) ==================== */}
        <section className="py-20 bg-white border-b border-slate-200/60" id="calculadora">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header Content Section */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="calculator-header">
              <span className="text-xs font-bold uppercase tracking-widest text-[#dfa12b] bg-[#dfa12b]/10 px-3 py-1 rounded-full">
                Simulador Dinámico
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d2c40] tracking-tight">
                Calcula tu Retorno de Inversión
              </h2>
              <div className="h-1 w-20 bg-[#dfa12b] mx-auto rounded-full"></div>
              <p className="text-slate-600 text-sm sm:text-base">
                Ajusta tu aportación mensual y navega por los distintos planes para comparar plazos, retornos garantizados y beneficios exclusivos.
              </p>
            </div>

            {/* Core Calculator Component Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="calculator-core-grid">
              
              {/* Left Slider / Interactive Section (Col-span-7) */}
              <div className="lg:col-span-7 bg-[#f7f9fb] rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-8 shadow-sm">
                
                {/* 1. Monthly aportation slider */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <Coins className="h-5 w-5 text-[#dfa12b]" />
                      1. Aportación Mensual Estimada:
                    </span>
                    <span className="text-3xl font-extrabold text-[#0d2c40] font-display">
                      ${aportacion.toLocaleString('es-MX')} <span className="text-sm font-medium text-slate-400">MXN</span>
                    </span>
                  </div>

                  {/* HTML Custom Styled Input Range Slider */}
                  <div className="pt-2">
                    <input
                      type="range"
                      min="2000"
                      max="10000"
                      step="500"
                      value={aportacion}
                      onChange={(e) => setAportacion(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#dfa12b] focus:outline-none"
                      id="contribution-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-bold px-1 pt-2">
                      <span>$2,000</span>
                      <span>$4,000</span>
                      <span>$6,000</span>
                      <span>$8,000</span>
                      <span>$10,000 MXN</span>
                    </div>
                  </div>
                </div>

                {/* 2. Interactive Plan Tabs */}
                <div className="space-y-4">
                  <span className="text-sm font-bold text-slate-700 uppercase tracking-wide block">
                    2. Selecciona tu Plan de Ahorro:
                  </span>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" id="plan-tabs-container">
                    {Object.values(plans).map((plan) => (
                      <button
                        key={plan.id}
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`py-3 px-2 text-center rounded-xl font-bold text-xs sm:text-sm transition-all border ${
                          selectedPlanId === plan.id
                            ? 'bg-[#dfa12b] text-[#0d2c40] border-[#dfa12b] shadow-sm'
                            : 'bg-white text-slate-500 border-slate-200 hover:text-[#0d2c40] hover:border-[#dfa12b]/30'
                        }`}
                        id={`tab-plan-${plan.id}`}
                      >
                        {plan.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info Note below slider */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] mt-0.5">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-700">¿Cómo funciona la proyección?</div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Este simulador utiliza las tasas de retorno garantizadas contractualmente para el programa PENSIÓNATE. Puedes ajustar tus montos cuantas veces quieras antes de enviar tus datos.
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Output Projections Section (Col-span-5) */}
              <div className="lg:col-span-5 flex flex-col" id="simulator-results-panel">
                <div className="bg-[#0d2c40] rounded-2xl text-white p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden shadow-2xl border border-[#0d2c40]">
                  {/* Decorative faint grid graphic */}
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#dfa12b]">Plan Activo</span>
                        <h4 className="font-display text-2xl font-bold">{activePlan.name}</h4>
                      </div>
                      <div className="bg-[#dfa12b]/15 text-[#dfa12b] text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest border border-[#dfa12b]/20">
                        Garantizado
                      </div>
                    </div>

                    {/* Timeline detail */}
                    <div className="space-y-1">
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#dfa12b]" />
                        Plazo del Plan:
                      </div>
                      <p className="text-sm font-medium text-slate-200 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5">
                        {activePlan.plazo}
                      </p>
                    </div>

                    {/* Return estimate detail */}
                    <div className="space-y-2">
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Coins className="h-4 w-4 text-[#dfa12b]" />
                        Retorno Estimado:
                      </div>
                      <div className="text-sm font-semibold text-white leading-relaxed bg-white/5 p-4 rounded-lg border border-white/5 whitespace-pre-line">
                        {activePlan.calcReturn(aportacion)}
                      </div>
                    </div>

                    {/* Conditional extra bonuses details */}
                    {activePlan.extra && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3.5 bg-[#dfa12b]/10 rounded-lg border border-[#dfa12b]/25 text-xs text-[#dfa12b] leading-relaxed font-semibold flex items-start gap-2"
                      >
                        <Sparkles className="h-4 w-4 shrink-0 mt-0.5" />
                        <span><strong>Beneficios Extra fijos:</strong> {activePlan.extra}</span>
                      </motion.div>
                    )}

                    {/* Specific unique note */}
                    <div className="text-xs text-slate-400 italic bg-black/10 p-3 rounded-lg">
                      <strong className="text-slate-300 font-medium">Nota:</strong> {activePlan.nota}
                    </div>

                  </div>

                  {/* Simulated ledger summary to make it look highly professional */}
                  <div className="pt-6 border-t border-white/10 mt-6 relative z-10 space-y-4">
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tu Proyección en Cifras:</div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-white/5 p-2.5 rounded border border-white/5">
                        <span className="text-slate-400 block mb-1">Tu Aportación Total:</span>
                        <span className="text-sm font-bold text-slate-100">${activePlan.calcTotalContributed(aportacion).toLocaleString('es-MX')} MXN</span>
                      </div>
                      <div className="bg-[#dfa12b]/5 p-2.5 rounded border border-[#dfa12b]/10">
                        <span className="text-slate-400 block mb-1">Rendimiento Generado:</span>
                        <span className="text-sm font-bold text-[#dfa12b]">+${activePlan.calcTotalGain(aportacion).toLocaleString('es-MX')} MXN</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        scrollToId('inicio');
                        const emailInput = document.getElementById('nombreCompleto');
                        if (emailInput) {
                          emailInput.focus();
                        }
                      }}
                      className="w-full mt-4 py-3 bg-[#dfa12b] hover:bg-[#c98e1e] text-[#0d2c40] font-bold rounded-xl text-center text-sm transition-all duration-200 shadow shadow-amber-500/20 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Solicitar este Plan con un Asesor
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ==================== 4. SECCIÓN: VENTAJAS GLOBALES DE NUESTROS PLANES ==================== */}
        <section className="py-20 bg-[#f7f9fb] border-b border-slate-200/60" id="ventajas">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header Content Section */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="advantages-header">
              <span className="text-xs font-bold uppercase tracking-widest text-[#dfa12b] bg-[#dfa12b]/10 px-3 py-1 rounded-full">
                Certezas Comerciales
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d2c40] tracking-tight">
                Ventajas Globales de Nuestros Planes
              </h2>
              <div className="h-1 w-20 bg-[#dfa12b] mx-auto rounded-full"></div>
              <p className="text-slate-600 text-sm sm:text-base">
                Elegir PENSIÓNATE es asegurar condiciones justas, transparentes y diseñadas para otorgar la máxima flexibilidad a los ahorradores.
              </p>
            </div>

            {/* Grid layout containing exactly the 6 requested business assurances */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="advantages-grid">
              
              {/* Advantage 1: Seguro de Apoyo Funerario */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    1
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Seguro de Apoyo Funerario
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Todos nuestros planes include, sin costo extra, un seguro de apoyo en gastos funerarios tanto para el titular como para sus beneficiarios designados.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-[#0d2c40] uppercase tracking-wide">
                  Beneficio Gratuito Incluido
                </div>
              </div>

              {/* Advantage 2: Sin Plazos Forzosos Absolutos */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    2
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Sin Plazos Forzosos Absolutos
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Si en algún momento decides no continuar con tu plan, te regresamos el capital acumulado hasta la fecha, aplicando una penalización fija de solo el 30%.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-amber-600 uppercase tracking-wide">
                  Garantía de Liquidez Parcial
                </div>
              </div>

              {/* Advantage 3: Seguro Extra Vitalicio */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    3
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Seguro Extra Vitalicio
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Al elegir el cobro mensual del Plan Vitalicio, cuentas con una póliza de seguro adicional para proteger tu patrimonio de por vida.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-[#0d2c40] uppercase tracking-wide">
                  Protección de por Vida
                </div>
              </div>

              {/* Advantage 4: Flexibilidad de Migración */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    4
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Flexibilidad de Migración
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Podrás cambiar de plan e incrementar tus metas de ahorro hasta 60 días antes de finalizar tu plan actual, sin ninguna penalización.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-amber-600 uppercase tracking-wide">
                  Ajustes Sin Penalización
                </div>
              </div>

              {/* Advantage 5: Transparencia Total */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    5
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Transparencia Total
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Recibe mensualmente un Estado de Cuenta digital detallado en donde se reflejan transparentemente tus aportaciones y el avance de tus rendimientos.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-[#0d2c40] uppercase tracking-wide">
                  Monitoreo 24/7 Digital
                </div>
              </div>

              {/* Advantage 6: Personalización a tu Medida */}
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 hover:border-[#dfa12b] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#dfa12b]/10 text-[#dfa12b] flex items-center justify-center font-bold font-display text-lg">
                    6
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0d2c40] group-hover:text-[#dfa12b] transition-colors">
                    Personalización a tu Medida
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Podemos crear un plan completamente personalizado incrementando tus aportaciones a partir del monto base de $2,000.00 mensuales.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 text-[11px] font-bold text-amber-600 uppercase tracking-wide">
                  Sin Límites de Ahorro
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==================== 5. SECCIÓN: PREGUNTAS FRECUENTES (FAQ) ==================== */}
        <section className="py-20 bg-white border-b border-slate-200/60" id="faq">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header Content Section */}
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-4" id="faq-header">
              <span className="text-xs font-bold uppercase tracking-widest text-[#dfa12b] bg-[#dfa12b]/10 px-3 py-1 rounded-full">
                Resolviendo Dudas
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d2c40] tracking-tight">
                Preguntas Frecuentes
              </h2>
              <div className="h-1 w-20 bg-[#dfa12b] mx-auto rounded-full"></div>
              <p className="text-slate-600 text-sm">
                Encuentra respuestas rápidas y claras a las consultas más habituales acerca de nuestro fondo para el retiro.
              </p>
            </div>

            {/* Accordion FAQ Component */}
            <div className="space-y-4" id="faq-accordion-group">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div 
                    key={index}
                    className="bg-[#f7f9fb] border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-slate-300"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left text-slate-800 font-bold font-display text-base sm:text-lg focus:outline-none transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="h-5 w-5 text-[#dfa12b] shrink-0" />
                        {faq.q}
                      </span>
                      <div className={`p-1 rounded-full bg-white border border-slate-200 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#dfa12b]' : 'text-slate-500'}`}>
                        <ChevronDown className="h-5 w-5" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/50 bg-white">
                            <p className="pl-8 border-l-2 border-[#dfa12b]">
                              {faq.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Sólidas Garantías Card */}
            <div className="mt-12 bg-[#0d2c40] rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-[#0d2c40] flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <h4 className="font-display text-xl font-bold text-white">¿Tienes alguna duda específica?</h4>
                <p className="text-slate-300 text-sm max-w-md">
                  Agenda una sesión remota de 15 minutos sin costo para desglosar tu propio contrato y resolver condiciones especiales.
                </p>
              </div>
              <button
                onClick={() => {
                  scrollToId('inicio');
                  const input = document.getElementById('nombreCompleto');
                  if (input) input.focus();
                }}
                className="py-3 px-6 bg-[#dfa12b] hover:bg-[#c98e1e] text-[#0d2c40] font-bold rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5 shrink-0 shadow-md cursor-pointer"
              >
                Solicitar Asesoría
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </section>

        {/* ==================== 6. CONTACTO DIRECTO SECTION ==================== */}
        <section className="py-20 bg-[#f7f9fb]" id="contacto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Side: Company Contact Data & Call Center Card */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8" id="contact-details-panel">
                <div className="space-y-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#dfa12b] bg-[#dfa12b]/10 px-3 py-1 rounded-full">
                    Atención Inmediata
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d2c40] tracking-tight">
                    Comunícate con Nosotros
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Estamos disponibles para ayudarte a planificar tu patrimonio de lunes a viernes en un horario de 9:00 AM a 6:00 PM. Puedes llamarnos directamente para recibir atención telefónica prioritaria.
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  {/* Contact Phone Card */}
                  <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-start gap-4">
                    <div className="bg-[#dfa12b]/15 text-[#dfa12b] p-3 rounded-lg">
                      <Phone className="h-6 w-6 stroke-[2]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Línea Telefónica Directa</div>
                      <a href="tel:2282199452" className="text-xl sm:text-2xl font-black text-[#0d2c40] hover:text-[#dfa12b] transition-colors block mt-1 tracking-tight">
                        228 219 9452
                      </a>
                      <span className="text-xs text-green-600 font-semibold flex items-center gap-1 mt-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Asesores Disponibles Ahora
                      </span>
                    </div>
                  </div>

                  {/* Corporate Office Card */}
                  <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-start gap-4">
                    <div className="bg-[#0d2c40]/5 text-[#0d2c40] p-3 rounded-lg">
                      <Building className="h-6 w-6 stroke-[2]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Oficinas Corporativas</div>
                      <p className="text-sm font-bold text-[#0d2c40] mt-1">
                        PENSIÓNATE Soluciones Financieras S.A. de C.V.
                      </p>
                      <p className="text-xs text-slate-500 leading-normal mt-0.5">
                        Xalapa, Veracruz, México.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Secure Compliance message */}
                <div className="p-4 bg-sky-50 rounded-xl border border-sky-100 flex items-center gap-3 text-xs text-sky-800">
                  <UserCheck className="h-5 w-5 text-sky-600 shrink-0" />
                  <span>Nuestros planes operan bajo estrictas normativas vigentes y están amparados ante contratos legales y de adhesión transparentes.</span>
                </div>
              </div>

              {/* Right Side: Map illustration & helpful resources */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6" id="contact-resources-panel">
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-[#0d2c40]">¿Qué sigue después de enviar mis datos?</h3>
                  <div className="h-0.5 w-12 bg-[#dfa12b]"></div>
                </div>

                {/* Steps Timeline Graphic */}
                <div className="space-y-6" id="contact-steps-timeline">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#0d2c40] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow">
                      1
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#0d2c40]">Diagnóstico Personalizado sin Costo</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Analizamos tu edad actual, tus posibilidades de aportación mensual y determinamos qué plan optimiza de mejor manera el interés compuesto para maximizar tu suma de retiro.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#0d2c40] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow">
                      2
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#0d2c40]">Presentación de tu Corrida Financiera</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Te mostramos una tabla mes con mes indicándote con precisión cuánto acumularás, cuándo recibirás tus bonos (en caso de aplicar) y las condiciones específicas de cobro.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#dfa12b] text-[#0d2c40] flex items-center justify-center font-bold text-xs shrink-0 shadow">
                      3
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#0d2c40]">Firma del Contrato de Adhesión</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Una vez de acuerdo, formalizamos tu programa mediante la firma digital o física de tu póliza de aportaciones seguras para comenzar a generar rendimientos de inmediato.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action CTA link */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 text-center sm:text-left">
                    ¿Prefieres escribirnos un correo directo?
                  </div>
                  <a 
                    href="mailto:contacto@pensionate.mx" 
                    className="flex items-center gap-1.5 text-xs font-bold text-[#0d2c40] hover:text-[#dfa12b] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#dfa12b]" />
                    contacto@pensionate.mx
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      {/* ==================== 6. FOOTER (PIE DE PÁGINA) ==================== */}
      <footer className="bg-[#0d2c40] text-white pt-16 pb-12 border-t border-white/5" id="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10" id="footer-links-grid">
            
            {/* Column 1: Brand & Desc */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-[#dfa12b] p-2 rounded-lg flex items-center justify-center">
                  <Shield className="h-5 w-5 text-[#0d2c40] stroke-[2.5]" />
                </div>
                <span className="font-display text-xl font-bold text-white tracking-wider">
                  PENSIÓN<span className="text-[#dfa12b]">ATE</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                PENSIÓNATE es una firma de soluciones de ahorro orientada a diseñar alternativas sólidas y transparentes para la planeación del retiro de los mexicanos. Protegemos tu futuro y multiplicamos tu capital con certeza contractual garantizada.
              </p>
              <div className="pt-2 text-xs font-bold text-[#dfa12b] flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                Atención Prioritaria: 228 219 9452
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 space-y-4">
              <h5 className="font-display text-sm font-bold uppercase tracking-wider text-white">Enlaces de Navegación</h5>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <button onClick={() => scrollToId('inicio')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">Inicio</button>
                <button onClick={() => scrollToId('quienes-somos')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">Quiénes Somos</button>
                <button onClick={() => scrollToId('calculadora')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">Simulador</button>
                <button onClick={() => scrollToId('ventajas')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">Ventajas</button>
                <button onClick={() => scrollToId('faq')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">FAQ</button>
                <button onClick={() => scrollToId('contacto')} className="text-left hover:text-white transition-colors py-1 cursor-pointer">Contacto</button>
              </div>
            </div>

            {/* Column 3: Legal Disclaimers & Contact */}
            <div className="lg:col-span-4 space-y-4 text-xs">
              <h5 className="font-display text-sm font-bold uppercase tracking-wider text-[#dfa12b]">Aviso Legal & Transparencia</h5>
              <p className="text-slate-400 leading-relaxed">
                El presente simulador financiero ofrece estimaciones de rendimiento basadas en las aportaciones fijas mensuales del cliente y las condiciones del contrato de ahorro. Los resultados y bonos están garantizados bajo los términos de adhesión y la normatividad financiera mexicana vigente.
              </p>
              <div className="flex gap-4 pt-1 text-slate-400">
                <a href="#inicio" className="hover:text-white transition-colors underline underline-offset-2">Aviso de Privacidad</a>
                <a href="#inicio" className="hover:text-white transition-colors underline underline-offset-2">Términos del Servicio</a>
              </div>
            </div>

          </div>

          {/* Subfooter bottom copy & social mock */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4" id="sub-footer">
            <p>
              &copy; {new Date().getFullYear()} PENSIÓNATE. Todos los derechos reservados. Diseñado para garantizar el porvenir de las familias mexicanas.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Redes Sociales Oficiales:</span>
              <a href="#inicio" className="hover:text-[#dfa12b] transition-colors">Facebook</a>
              <span className="text-slate-600">|</span>
              <a href="#inicio" className="hover:text-[#dfa12b] transition-colors">LinkedIn</a>
              <span className="text-slate-600">|</span>
              <a href="#inicio" className="hover:text-[#dfa12b] transition-colors">Instagram</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
