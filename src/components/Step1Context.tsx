import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, ArrowRight } from 'lucide-react';

export default function Step1Context({ appData, setAppData, onComplete }: any) {
  const [messages, setMessages] = useState([
    { role: 'ai', content: '¡Hola! Soy tu asistente de IA de Enlace Global. Para personalizar tu matriz de riesgos y realizar el análisis PESTLE, necesito investigar un poco sobre tu empresa. ¿Cuál es el nombre de tu organización?' }
  ]);
  const [input, setInput] = useState('');
  const [chatStep, setChatStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAnalysis = (name: string, sector: string) => {
    return {
      pestle: [
        { category: 'Político', risks: [`Nuevas regulaciones gubernamentales para el sector ${sector}`, `Inestabilidad política en regiones clave para ${name}`] },
        { category: 'Económico', risks: [`Impacto de la inflación en los costos operativos de ${sector}`, `Volatilidad en tasas de interés afectando financiamiento`] },
        { category: 'Sociocultural', risks: [`Cambios en las preferencias de los clientes de ${name}`, `Dificultad para retener talento especializado en ${sector}`] },
        { category: 'Tecnológico', risks: [`Ciberataques dirigidos a la infraestructura de ${name}`, `Disrupción por nuevas tecnologías de IA en el sector ${sector}`] },
        { category: 'Legal', risks: [`Cumplimiento normativo estricto (Compliance) para ${sector}`, `Riesgos de litigios por protección de datos`] },
        { category: 'Ambiental', risks: [`Nuevas normativas de emisiones de carbono para ${sector}`, `Impacto de eventos climáticos en la cadena de suministro`] },
      ],
      emergingRisks: [
        { title: `Disrupción en Cadena de Valor de ${sector}`, impact: 'Alto', prob: 'Media' },
        { title: `Fraude Transaccional Avanzado en ${name}`, impact: 'Alto', prob: 'Alta' },
        { title: `Cambio Regulatorio Inesperado`, impact: 'Medio', prob: 'Alta' },
      ]
    };
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    
    const userText = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      let nextAiMessage = '';
      let updatedCompany = { ...appData.company };

      if (chatStep === 0) {
        updatedCompany.name = userText;
        nextAiMessage = `Excelente, he registrado "${userText}". Ahora, por favor indícame el NIT (Número de Identificación Tributaria) de la empresa para consultar bases de datos públicas.`;
        setChatStep(1);
      } else if (chatStep === 1) {
        updatedCompany.nit = userText;
        nextAiMessage = `Gracias. NIT ${userText} validado preliminarmente. Finalmente, ¿en qué sector económico opera ${updatedCompany.name}? (Ej. Financiero, Salud, Logística, Retail...)`;
        setChatStep(2);
      } else if (chatStep === 2) {
        updatedCompany.sector = userText;
        nextAiMessage = `Perfecto. Estoy investigando a ${updatedCompany.name} (NIT: ${updatedCompany.nit}) en el sector ${userText}... Analizando entorno macroeconómico, normativas recientes y tendencias tecnológicas...`;
        setChatStep(3);
        
        // Simulate AI investigation delay
        setTimeout(() => {
          const analysis = generateAnalysis(updatedCompany.name, updatedCompany.sector);
          setAppData({
            ...appData,
            company: updatedCompany,
            pestle: analysis.pestle,
            emergingRisks: analysis.emergingRisks
          });
          
          setMessages(prev => [...prev, { 
            role: 'ai', 
            content: `¡Investigación completada! He estructurado el análisis PESTLE y he identificado los primeros riesgos emergentes para ${updatedCompany.name}. He actualizado automáticamente los siguientes módulos. Puedes avanzar al Paso 2 para revisar los resultados.` 
          }]);
          setIsTyping(false);
        }, 2500);
      }

      setAppData({ ...appData, company: updatedCompany });
      
      if (chatStep < 2) {
        setMessages(prev => [...prev, { role: 'ai', content: nextAiMessage }]);
        setIsTyping(false);
      } else if (chatStep === 2) {
        setMessages(prev => [...prev, { role: 'ai', content: nextAiMessage }]);
        // isTyping remains true until the investigation timeout finishes
      }
    }, 800);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Paso 1: Contexto Empresarial</h2>
          <p className="text-gray-500">Define el entorno de tu organización. La IA investigará y nutrirá los siguientes pasos.</p>
        </div>
        {chatStep >= 3 && !isTyping && (
          <button 
            onClick={onComplete}
            className="flex items-center gap-2 bg-brand-green text-white px-4 py-2 rounded-xl hover:bg-brand-green/90 transition-colors font-medium cursor-pointer shadow-sm"
          >
            Ver Análisis Generado <ArrowRight size={18} />
          </button>
        )}
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-brand-green/10 text-brand-green'}`}>
                {msg.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'ai' ? 'bg-gray-50 text-gray-700 rounded-tl-none' : 'bg-brand-blue text-white rounded-tr-none'}`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-brand-blue/10 text-brand-blue">
                <Bot size={20} />
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 text-gray-700 rounded-tl-none flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-brand-blue" />
                <span className="text-sm text-gray-500">La IA está procesando...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={chatStep === 3 ? "Análisis completado. Ve al siguiente paso." : "Escribe tu respuesta aquí..."} 
              disabled={chatStep === 3 || isTyping}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 bg-white disabled:bg-gray-100 disabled:text-gray-400"
            />
            <button 
              onClick={handleSend}
              disabled={chatStep === 3 || isTyping || !input.trim()}
              className="px-6 py-3 bg-brand-blue text-white rounded-xl hover:bg-brand-blue/90 transition-colors flex items-center gap-2 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Enviar</span>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
