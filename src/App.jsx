import React, { useState, useEffect } from 'react';
import { 
  Shield, FileText, Users, Lock, ArrowRight, ScanLine, 
  UploadCloud, CheckCircle, Building2, UserCircle, 
  AlertTriangle, GlobeLock, Accessibility, Activity, 
  Eye, CheckSquare, LogOut, Database, FileSignature, 
  Smartphone, Globe, Info, Server, Share2, FileCheck, 
  Camera, XCircle, Search, Menu, X, ChevronLeft, Monitor
} from 'lucide-react';

/**
 * CHIAROPA - VERSIONE DEFINITIVA E STABILE
 * ------------------------------------------------
 * FIX ANIMAZIONI: Ripristinato metodo CSS puro (Keyframes) per garantire l'animazione di ingresso.
 * FIX UX: Allineamento pulsanti mantenuto.
 * FIX DATI: Reset dello stato corretto.
 */

const App = () => {
  // --- STATE MANAGEMENT ---
  const [view, setView] = useState('landing');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [highContrast, setHighContrast] = useState(false);
  
  // Data State
  const MAX_CHARS = 10000;
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [editableSynthesis, setEditableSynthesis] = useState(''); 
  const [estimatedCost, setEstimatedCost] = useState(null); 
  
  // Admin State
  const [adminUser, setAdminUser] = useState(null);
  const [docStatus, setDocStatus] = useState('draft'); 
  const [inputType, setInputType] = useState('manual');
  const [publishTarget, setPublishTarget] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false); 

  // --- CONFIGURAZIONE LOGICHE E TESTI ---
  const SAMPLE_DOC = `DETERMINAZIONE N. 452 del 24/11/2024.\nOGGETTO: Affidamento diretto ex art. 50, c. 1, lett. b) del D.Lgs. 36/2023 per servizio manutenzione verde pubblico.\nDATO ATTO che è pervenuta una sola offerta dalla ditta 'VerdeVivo Srl'.`;
  
  // Reset Data State
  const resetDataState = () => {
      setInputText('');
      setResult(null);
      setError(null);
      setEditableSynthesis('');
      setEstimatedCost(null);
      setDocStatus('draft');
      setInputType('manual');
      setPublishTarget([]);
  };

  const handleViewOriginal = () => {
    console.log("Simulazione: Apertura del Documento Originale N. 452/2024 per verifica Audit Trail.");
    const originalDocUrl = "https://placehold.co/800x600/2563EB/FFFFFF?text=ATTO+ORIGINALE+PROTOCOLLATO";
    window.open(originalDocUrl, '_blank', 'noopener,noreferrer'); 
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => { setIsDragging(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (e.dataTransfer.files.length > 1) {
          handleBatchProcess(e.dataTransfer.files.length);
      } else {
          setInputType('upload_drag');
          simulateFileUpload();
      }
    }
  };

  const handleBatchProcess = (count = 50) => {
      resetDataState(); 
      setLoading(true);
      setLoadingStep(`Avvio elaborazione in blocco per ${count} documenti...`);
      setTimeout(() => setLoadingStep('Anonimizzazione di massa e analisi...'), 2000);
      setTimeout(() => setLoadingStep('Generazione di 50 sintesi con convalida automatica...'), 4000);
      setTimeout(() => {
          const cost = (count * 0.05).toFixed(2); 
          setResult({
              citizen: `Elaborazione Batch completata. I 50 atti sono stati processati e sono pronti per la revisione in un registro separato.`,
              admin: `BATCH LOG:\n- Atti processati: ${count}\n- Atti con anomalia (Revisione Manuale): 2\n- Atti pronti per la pubblicazione: 48.`,
              timestamp: new Date().toISOString()
          });
          setEditableSynthesis(`Sintesi Batch Completata per ${count} Documenti.`); 
          setEstimatedCost(Math.max(0.50, parseFloat(cost)));
          setLoading(false); 
          setLoadingStep('');
          setDocStatus('validated_batch');
      }, 7000);
  };

  const theme = {
    baseBg: highContrast ? "bg-black" : "bg-slate-50",
    baseText: highContrast ? "text-yellow-300 font-mono" : "text-slate-800 font-sans",
    card: highContrast ? "bg-black border-2 border-yellow-300" : "bg-white border border-slate-200 shadow-xl",
    citizenPrimary: highContrast ? "bg-yellow-300 text-black" : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200/50",
    adminHeader: "bg-slate-900 text-white",
    adminPrimary: highContrast ? "bg-yellow-300 text-black" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200/50",
  };

  const validateInput = (text) => {
    if (text.length === 0) return { valid: false, reason: "Il campo testo è vuoto." };
    if (text.length > MAX_CHARS) return { valid: false, reason: `Il testo supera il limite massimo di ${MAX_CHARS} caratteri.` };
    if (!adminUser) {
        const keywords = ['determina', 'delibera', 'comune', 'protocollo', 'avviso', 'ordinanza', 'art.', 'legge', 'visto'];
        if (!keywords.some(k => text.toLowerCase().includes(k))) return { valid: false, reason: "Input Rifiutato: Non sembra un atto amministrativo ufficiale." };
    }
    return { valid: true };
  };

  const handleProcessAI = () => {
    setError(null); 
    setResult(null);
    setEditableSynthesis('');
    setEstimatedCost(null);
    setDocStatus('draft'); 

    const validation = validateInput(inputText);
    if (!validation.valid) { setError(validation.reason); return; }

    setLoading(true);
    setLoadingStep('Anonimizzazione Dati (GDPR)...');
    setTimeout(() => setLoadingStep('Analisi Semantica e Riferimenti Normativi...'), 1500);
    setTimeout(() => {
      const generatedText = `Il Comune ha affidato i lavori di manutenzione del verde pubblico alla ditta "VerdeVivo Srl" per 4.500€ + IVA. Trattandosi di un importo basso, l'affidamento è diretto.`;
      const cost = (inputText.length / 1000).toFixed(2);
      setResult({
        citizen: generatedText,
        admin: `ANALISI TECNICA:\n- Procedura: Affidamento diretto (Art. 50 D.Lgs 36/2023).\n- Rischio: BASSO.`,
        timestamp: new Date().toISOString()
      });
      setEditableSynthesis(generatedText); 
      setEstimatedCost(Math.max(0.01, cost));
      setLoading(false); 
      setLoadingStep('');
    }, 3500);
  };

  const handleAdminImport = (source) => {
    setLoading(true); setInputType(source); setMobileMenuOpen(false);
    setLoadingStep(source === 'protocollo' ? 'Ricerca e Scaricamento Atti...' : 'Verifica Firma P7M e OCR...');
    setDocStatus('draft'); 
    setResult(null);
    setTimeout(() => { 
        setInputText(SAMPLE_DOC + `\n\n[METADATI: Origine ${source.toUpperCase()} - Analisi Antivirus OK]`); 
        setLoading(false); 
        setLoadingStep('');
    }, 2000);
  };
  
  const simulateFileUpload = () => {
      setLoading(true); setLoadingStep('Scansione OCR...');
      setTimeout(() => { setInputText(SAMPLE_DOC); setLoading(false); }, 1500);
  };

  const togglePublishTarget = (target) => {
    setPublishTarget(prev => prev.includes(target) ? prev.filter(t => t !== target) : [...prev, target]);
  };

  // --- VIEWS ---

  if (view === 'info') {
    return (
      <div className={`min-h-screen p-6 md:p-12 ${theme.baseBg} ${theme.baseText}`}>
        <div className="max-w-4xl mx-auto">
            <button onClick={() => setView('landing')} className="mb-8 font-bold flex items-center gap-2 hover:underline">
               <ChevronLeft className="w-5 h-5" /> Torna alla Home
            </button>
            <div className="space-y-8 animate-in fade-in">
                <header>
                    <h1 className="text-4xl font-bold mb-4 flex items-center gap-3 text-blue-600"><Shield className="w-10 h-10" /> Manifesto ChiaroPA</h1>
                    <p className="text-xl opacity-70">L'interfaccia umana della Pubblica Amministrazione.</p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className={`p-8 rounded-2xl bg-white border border-slate-200 shadow-lg`}>
                        <h3 className="text-xl font-bold mb-4 text-blue-700 flex items-center gap-2"><FileText /> Documenti Supportati</h3>
                        <ul className="space-y-2 list-disc pl-5 opacity-80">
                            <li>Determine & Delibere</li>
                            <li>Ordinanze Sindacali</li>
                            <li>Bandi e Avvisi</li>
                            <li>Riferimento a **L. 241/90 (Trasparenza)**</li>
                        </ul>
                    </div>
                    <div className={`p-8 rounded-2xl bg-white border border-slate-200 shadow-lg`}>
                        <h3 className="text-xl font-bold mb-4 text-emerald-700 flex items-center gap-2"><CheckCircle /> Obiettivi e Compliance</h3>
                        <ul className="space-y-2 list-disc pl-5 opacity-80">
                            <li>Trasparenza Radicale</li>
                            <li>Rispetto **Misure PNRR 1.4.1**</li>
                            <li>Accessibilità (WCAG)</li>
                            <li>**Ottimizzazione Risorse (Costo AI ~0.05€/atto)**</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // 2. LANDING PAGE
  if (view === 'landing') {
    return (
      <div className={`min-h-screen flex flex-col md:flex-row ${theme.baseBg} ${theme.baseText} overflow-hidden`}>
        {/* CSS KEYFRAMES INIETTATO DIRETTAMENTE */}
        <style>{`
          @keyframes slideInLeft {
            0% { transform: translateX(-100%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideInRight {
            0% { transform: translateX(100%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          /* Classi di utilità per l'animazione */
          .anim-slide-left {
            animation: slideInLeft 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          }
          .anim-slide-right {
            animation: slideInRight 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          }
        `}</style>

        <div className="fixed top-6 right-6 z-50 flex gap-3">
           <button onClick={() => setView('info')} className="px-4 py-2 bg-white/50 backdrop-blur rounded-full border border-slate-300 font-bold text-xs flex items-center gap-2 hover:bg-white transition-all shadow-sm">
             <Info className="w-4 h-4" /> Manifesto & Scopo
           </button>
           <button onClick={() => setHighContrast(!highContrast)} className="p-2 bg-white/50 backdrop-blur rounded-full border border-slate-300 flex items-center gap-2 text-xs font-bold hover:bg-white transition-all shadow-sm">
             <Accessibility className="w-4 h-4" />
           </button>
        </div>

        {/* CITTADINO - Animazione CSS Pura */}
        <div className={`md:w-1/2 p-10 flex flex-col justify-center items-start border-r border-slate-200 bg-emerald-50 anim-slide-left`}>
          <div className={`p-5 rounded-3xl mb-8 shadow-sm ${highContrast ? 'bg-yellow-300 text-black' : 'bg-white text-emerald-600'}`}>
             <UserCircle className="w-12 h-12" />
          </div>
          <h2 className="text-5xl font-bold mb-6 tracking-tight text-slate-800">Cittadino</h2>
          
          <p className="text-xl opacity-80 mb-10 max-w-md text-slate-600 min-h-[4rem]">Traduci atti burocratici in linguaggio semplice.</p>
          
          <button onClick={() => { resetDataState(); setView('citizen'); }} className={`px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-lg transition-transform active:scale-95 ${theme.citizenPrimary}`}>
             Semplifica Atto <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* PA - Animazione CSS Pura */}
        <div className={`md:w-1/2 p-10 flex flex-col justify-center items-start bg-slate-900 text-white anim-slide-right`}>
          <div className={`p-5 rounded-3xl mb-8 shadow-sm ${highContrast ? 'bg-white text-black' : 'bg-slate-800 text-blue-400 border border-slate-700'}`}>
             <Building2 className="w-12 h-12" />
          </div>
          <h2 className="text-5xl font-bold mb-6 tracking-tight">Personale PA</h2>
          
          <p className="text-xl opacity-80 mb-10 max-w-md text-blue-100 min-h-[4rem]">Suite Enterprise: Analisi Atti, Protocollo, OCR e Albo.</p>
          
          <button onClick={() => setView('login')} className={`px-8 py-4 rounded-lg font-bold flex items-center gap-3 shadow-lg transition-transform active:scale-95 ${highContrast ? 'border-2 border-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
             <Lock className="w-4 h-4" /> Accesso SPID
          </button>
        </div>
      </div>
    );
  }

  if (view === 'citizen') {
    return (
      <div className={`min-h-screen ${theme.baseBg} ${theme.baseText}`}>
        <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur z-20 border-b border-slate-200">
          <button onClick={() => { resetDataState(); setView('landing'); }} className="font-bold flex items-center gap-2 hover:opacity-60 transition-opacity">
            <ChevronLeft className="w-5 h-5" /> Home
          </button>
          <div className="flex items-center gap-2 text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full text-xs uppercase tracking-wider border border-emerald-100">
            <Shield className="w-4 h-4" /> ChiaroPA Citizen
          </div>
        </header>

        <main className="max-w-3xl mx-auto p-6 mt-8 animate-in slide-in-from-bottom-4">
          {!result ? (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-3 text-slate-800">Semplificazione Atti Ufficiali</h1>
                <p className="opacity-60 text-lg">Carica una foto, un PDF o incolla il testo (Max {MAX_CHARS} caratteri).</p>
              </div>
              
              <p className="text-center text-xs text-slate-500">
                  <span className="font-semibold text-slate-700 mr-1">Formati ammessi:</span> PDF, DOCX, P7M (solo testo), JPG, PNG.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button onClick={simulateFileUpload} className={`p-8 border-2 border-dashed rounded-2xl flex flex-col items-center gap-4 transition-all hover:bg-emerald-50 bg-white group border-emerald-100 hover:border-emerald-400`}>
                  <div className="bg-emerald-50 p-3 rounded-full group-hover:bg-emerald-100 transition-colors"><Camera className="w-6 h-6 text-emerald-600" /></div>
                  <span className="font-bold text-sm">Scansiona Foto</span>
                </button>
                <button onClick={simulateFileUpload} className={`p-8 border-2 border-dashed rounded-2xl flex flex-col items-center gap-4 transition-all hover:bg-blue-50 bg-white group border-blue-100 hover:border-blue-400`}>
                  <div className="bg-blue-50 p-3 rounded-full group-hover:bg-blue-100 transition-colors"><UploadCloud className="w-6 h-6 text-blue-600" /></div>
                  <span className="font-bold text-sm">Carica PDF</span>
                </button>
              </div>

              <div className="relative group">
                <textarea 
                  value={inputText}
                  onChange={(e) => { setInputText(e.target.value); setError(null); }}
                  placeholder="Oppure incolla qui il testo..."
                  maxLength={MAX_CHARS}
                  className={`w-full h-48 p-6 rounded-2xl border transition-all ${error ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-400 bg-white shadow-sm'} outline-none resize-none`}
                />
                <span className="absolute bottom-3 right-5 text-xs text-slate-500">
                    {inputText.length} / {MAX_CHARS}
                </span>

                {loading && (
                   <div className="absolute inset-0 bg-white/95 rounded-2xl flex flex-col items-center justify-center z-10 backdrop-blur-sm">
                      <Activity className="w-8 h-8 text-emerald-600 animate-spin mb-2" />
                      <span className="text-sm font-bold text-emerald-800 animate-pulse tracking-wide">{loadingStep}</span>
                   </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div><h4 className="font-bold text-red-800 text-sm">Input Rifiutato</h4><p className="text-sm text-red-700 mt-1">{error}</p></div>
                </div>
              )}

              <button onClick={handleProcessAI} disabled={!inputText || loading || inputText.length > MAX_CHARS} className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-emerald-200/50 transition-all active:scale-95 ${loading || !inputText || inputText.length > MAX_CHARS ? 'bg-slate-300 cursor-not-allowed' : theme.citizenPrimary}`}>
                Semplifica Ora ✨
              </button>
            </div>
          ) : (
            <div className={`rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 bg-white border border-slate-200 shadow-xl`}>
              <div className="bg-emerald-50 p-5 border-b border-emerald-100 flex justify-between items-center">
                <span className="font-bold text-emerald-800 flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Spiegazione Semplificata</span>
                <span className="text-[10px] font-mono bg-white px-2 py-1 rounded text-emerald-600 uppercase border border-emerald-200">AI Generated</span>
              </div>
              <div className="p-8 text-lg leading-relaxed">{result.citizen}</div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                 <button onClick={handleViewOriginal} className="text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline flex items-center justify-center mx-auto gap-2">
                     <Eye className="w-4 h-4" /> Visualizza Documento Originale
                 </button>
              </div>

              <div className="bg-amber-50 p-5 border-t border-amber-100 flex gap-3 items-start">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed"><strong>DISCLAIMER:</strong> Testo generato da IA. Fa fede l'atto originale.</div>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                 <button onClick={resetDataState} className="text-sm font-bold text-slate-500 hover:text-slate-800 hover:underline">Analizza un altro documento</button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  if (view === 'login') {
    return (
       <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-2xl border-t-4 border-blue-800 relative animate-in zoom-in-95">
          <button onClick={() => setView('landing')} className="absolute top-4 left-4 text-slate-400 hover:text-slate-800 transition-colors"><ChevronLeft className="w-6 h-6" /></button>
          <div className="text-center mb-8 mt-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-800"><Building2 className="w-8 h-8" /></div>
            <h2 className="text-2xl font-bold text-slate-800">Portale Dipendenti</h2>
            <p className="text-sm text-slate-500 mt-1">Accesso sicuro servizi Back-Office</p>
          </div>
          <button 
            onClick={() => { setLoading(true); setTimeout(() => { setAdminUser({ name: 'Dott. Mario Rossi' }); resetDataState(); setView('admin'); setLoading(false); }, 1500); }}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg"
          >
            {loading ? 'Connessione...' : <><Lock className="w-4 h-4" /> Entra con SPID</>}
          </button>
        </div>
      </div>
    );
  }

  // 5. ADMIN DASHBOARD
  if (view === 'admin') {
    if (!adminUser) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
                <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 text-center">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-3" />
                    <h3 className="font-bold text-lg">Errore di Sessione</h3>
                    <p className="text-sm mb-4">Non risulta nessun utente autenticato.</p>
                    <button onClick={() => setView('login')} className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700">Torna al Login</button>
                </div>
            </div>
        );
    }
    
    return (
      <div className={`min-h-screen flex flex-col ${theme.baseBg} ${theme.baseText}`}>
        
        {/* HEADER ADMIN */}
        <header className={`${theme.adminHeader} p-4 flex justify-between items-center shadow-lg z-50 sticky top-0`}>
          <div className="flex items-center gap-3">
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 hover:bg-slate-800 rounded"><Menu className="w-6 h-6" /></button>
             <Shield className="w-6 h-6 text-blue-400" />
             <div><h1 className="font-bold text-sm tracking-wider">CHIAROPA <span className="opacity-50 font-normal">ENTERPRISE</span></h1></div>
          </div>
          <div className="flex items-center gap-4 text-sm">
             <div className="text-right hidden md:block leading-tight">
               <div className="font-bold">{adminUser.name}</div><div className="text-[10px] text-green-400">● Connected</div>
             </div>
             <button onClick={() => { resetDataState(); setAdminUser(null); setView('landing'); }} className="bg-slate-800 p-2 rounded hover:bg-slate-700 transition-colors" title="Disconnetti"><LogOut className="w-4 h-4" /></button>
          </div>
        </header>

        {/* CONTENITORE PRINCIPALE */}
        <div className="flex-1 flex overflow-hidden relative p-4 md:p-8 space-x-4 md:space-x-8">
          
          {mobileMenuOpen && ( <div className="absolute inset-0 bg-slate-900/50 z-40 md:hidden" onClick={() => setMobileMenuOpen(false)}></div> )}

          {/* SIDEBAR */}
          <aside className={`absolute md:relative z-30 w-72 h-full flex flex-col shadow-xl md:shadow-none transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} bg-white border-r border-slate-200 rounded-2xl`}>
             <div className="flex justify-between items-center md:hidden mb-6 pb-4 border-b p-4">
                <span className="font-bold text-slate-700">Menu Navigazione</span>
                <button onClick={() => setMobileMenuOpen(false)}><X className="w-6 h-6 text-slate-500" /></button>
             </div>
             
             <div className="p-4 flex-1">
                 <h4 className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-100 text-slate-700 font-bold text-lg">
                    <Database className="w-5 h-5 text-blue-600" /> Sorgenti Dati
                 </h4>
                 <div className="relative px-2 mb-3">
                     <input type="text" placeholder="Cerca N. Protocollo..." className="w-full p-2 pl-8 border border-slate-300 rounded-lg text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500 focus:shadow-lg outline-none" />
                     <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                 </div>
                 
                 <button onClick={() => handleAdminImport('protocollo')} className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg text-sm transition-all text-left group">
                    <div className="bg-blue-100 p-2 rounded text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors"><Database className="w-4 h-4" /></div>
                    <div><div className="font-bold text-slate-700">Protocollo</div><div className="text-[10px] text-slate-400">JEnte / SicraWeb</div></div>
                 </button>
                 
                 <button onClick={() => handleAdminImport('upload')} className="w-full flex items-center gap-3 p-3 bg-white hover:bg-orange-50 border border-slate-200 hover:border-orange-300 rounded-lg text-sm transition-all text-left group">
                    <div className="bg-orange-100 p-2 rounded text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors"><FileSignature className="w-4 h-4" /></div>
                    <div><div className="font-bold text-slate-700">Upload P7M</div><div className="text-[10px] text-slate-400">Analisi Antivirus e OCR</div></div>
                 </button>
                 
                 <div className="mt-8 border-t pt-4 border-slate-100">
                     <button onClick={() => handleBatchProcess(50)} className="w-full py-3 rounded-lg text-white font-bold text-sm bg-purple-600 hover:bg-purple-700 transition-all shadow-md active:scale-95 flex items-center justify-center gap-2">
                         <Monitor className="w-4 h-4" /> Elabora più Atti (Batch)
                     </button>
                 </div>
             </div>

             <div className="mt-auto p-4 bg-slate-100 border border-slate-200 rounded-xl text-xs space-y-2 m-4">
                <div className="flex justify-between"><span>Privacy Mode:</span> <span className="font-bold text-green-600">Active</span></div>
                <div className="flex justify-between"><span>Server:</span> <span className="font-mono">EU-West-3</span></div>
                <p className="text-[10px] text-slate-500 pt-2 border-t border-slate-200">
                    *I dati non vengono utilizzati per l'addestramento dei modelli LLM.
                </p>
             </div>
          </aside>

          {/* MAIN CONTENT ADMIN */}
          <main className="flex-1 overflow-y-auto bg-slate-100/50">
             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 h-full pb-20">
                
                {/* INPUT PANEL */}
                <div className={`p-6 rounded-2xl flex flex-col h-[500px] lg:h-auto bg-white border border-slate-200 shadow-sm`}>
                   <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                     <h3 className="font-bold flex items-center gap-2 text-slate-700"><FileText className="w-5 h-5 text-blue-600" /> Anteprima Atto</h3>
                     <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded border">SOURCE: {inputType.toUpperCase()}</span>
                   </div>
                   
                   <div 
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`relative flex-1 p-2 transition-all duration-300 ${isDragging ? 'border-4 border-dashed border-blue-500 bg-blue-50 rounded-xl' : ''}`}
                   >
                     <textarea 
                       value={inputText}
                       onChange={(e) => setInputText(e.target.value)}
                       className={`w-full h-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono resize-none focus:ring-4 focus:ring-blue-500 focus:shadow-lg outline-none ${isDragging ? 'opacity-50' : 'focus:ring-blue-500'}`}
                       placeholder="TRASCINA QUI L'ATTO UFFICIALE (PDF, P7M) OPPURE INCOLLA IL TESTO..."
                     />
                     
                     {isDragging && (
                          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
                              <UploadCloud className="w-12 h-12 text-blue-600 mb-3 animate-bounce" />
                              <span className="text-xl font-bold text-blue-800">Rilascia il file per avviare l'analisi.</span>
                          </div>
                     )}

                     {loading && (
                        <div className="absolute inset-0 bg-white/90 z-30 flex flex-col items-center justify-center text-blue-600 backdrop-blur-sm rounded-xl">
                            <Activity className="w-8 h-8 animate-spin mb-3" /><span className="text-xs font-mono font-bold animate-pulse">{loadingStep}</span>
                        </div>
                     )}
                   </div>
                   
                   {inputText.length > 0 && !loading && (
                       <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-xs flex items-center gap-2 animate-in fade-in">
                           <GlobeLock className="w-4 h-4 text-green-600 shrink-0" />
                           <span className="font-semibold text-green-800">
                               Stato Mascheramento Dati (PII): <span className="font-extrabold">COMPLETATO</span>
                           </span>
                       </div>
                   )}
                   
                   <div className="mt-4 flex justify-end">
                     <button onClick={handleProcessAI} disabled={loading || !inputText} className={`px-6 py-3 rounded-lg text-white font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center gap-2 ${loading || !inputText ? 'bg-slate-300 cursor-not-allowed shadow-none' : theme.adminPrimary}`}>
                       {loading && inputText ? 'Analisi in corso...' : 'Avvia Analisi e Sintesi'}
                     </button>
                   </div>
                </div>

                {/* OUTPUT PANEL */}
                <div className={`p-6 rounded-2xl flex flex-col h-auto bg-white border border-slate-200 shadow-sm`}>
                   <h3 className="font-bold flex items-center gap-2 mb-4 pb-4 border-b border-slate-100 text-slate-700"><Server className="w-5 h-5 text-purple-600" /> Output & Convalida</h3>
                   
                   <div className="mb-4">
                       <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Modifica Sintesi (Editing Finale)</label>
                       <textarea
                            value={editableSynthesis}
                            onChange={(e) => setEditableSynthesis(e.target.value)}
                            placeholder="Sintesi generata dall'AI in attesa di elaborazione..."
                            className="w-full h-32 p-3 border border-slate-300 rounded-lg resize-none text-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500 focus:shadow-lg outline-none"
                            disabled={!result}
                        />
                         <div className="text-xs text-slate-500 mt-1 flex justify-between">
                            <span>Sintesi basata su: <span className="font-mono">{result ? 'Output IA' : 'Nessuno'}</span></span>
                            {editableSynthesis.length > 0 && <span>Lunghezza: {editableSynthesis.length} caratteri</span>}
                        </div>
                   </div>
                   
                   <div className="space-y-3">
                       {estimatedCost !== null && (
                           <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg animate-in fade-in">
                               <div className="flex items-center">
                                   <Activity className="w-4 h-4 mr-2 text-blue-600"/>
                                   <span className="text-xs font-bold text-blue-800 uppercase">Costo Stimato Elaborazione</span>
                               </div>
                               <span className="text-lg font-extrabold text-blue-700">{estimatedCost.toFixed(2)} €</span>
                           </div>
                       )}
                       
                       <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 overflow-auto min-h-[50px] shadow-inner">
                         {!result ? (
                           <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50"><p className="text-xs font-bold">In attesa di analisi...</p></div>
                         ) : (
                           <div className="space-y-1 animate-in fade-in">
                             <strong className="block text-xs text-slate-800">System Log:</strong>
                             <p className="text-[10px] font-mono text-slate-600">{result.admin}</p>
                           </div>
                         )}
                       </div>
                       
                       {result && (
                           <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-1">
                                <strong className="block text-amber-800 uppercase">Audit & Rischio Normativo</strong>
                                <div className="flex justify-between">
                                    <span className="font-medium text-slate-600">Riferimento Atto:</span>
                                    <span className="font-mono text-slate-800">DETERMINAZIONE N. 452/2024</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-medium text-slate-600">Data Atto:</span>
                                    <span className="font-mono text-slate-800">24/11/2024</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-medium text-slate-600">Conformità D.Lgs 36/2023:</span>
                                    <span className="font-bold text-green-600">VERIFICATA</span>
                                </div>
                           </div>
                       )}
                   </div>
                   
                   <div className="space-y-4 mt-6">
                        <label className="text-xs font-bold text-slate-400 uppercase">Seleziona Canali</label>
                        <div className="flex gap-3">
                            <button onClick={() => togglePublishTarget('albo')} className={`flex-1 py-3 px-2 text-xs border rounded-lg flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${publishTarget.includes('albo') ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                                <Globe className="w-5 h-5" /> Albo Pretorio
                            </button>
                            <button onClick={() => togglePublishTarget('app_io')} className={`flex-1 py-3 px-2 text-xs border rounded-lg flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${publishTarget.includes('app_io') ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                                <Smartphone className="w-5 h-5" /> App IO
                            </button>
                        </div>
                   
                     {result && docStatus === 'draft' ? (
                       <>
                       <button onClick={handleViewOriginal} className="w-full py-2 mb-2 text-sm font-bold border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center gap-2 active:scale-95">
                           <Eye className="w-4 h-4" /> Visualizza Atto Originale
                       </button>

                       <button onClick={() => { setDocStatus('validated'); }} disabled={publishTarget.length === 0 || editableSynthesis.length === 0} className={`w-full text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:-translate-y-1 ${publishTarget.length === 0 || editableSynthesis.length === 0 ? 'bg-slate-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-green-200 shadow-lg'}`}>
                         <Share2 className="w-5 h-5" /> Valida e Pubblica
                       </button>
                       </>
                     ) : docStatus === 'validated' ? (
                       <div className="bg-green-50 text-green-700 p-4 rounded-lg border border-green-200 text-center font-bold text-sm space-y-1 shadow-sm animate-in zoom-in">
                           <FileCheck className="w-5 h-5 mx-auto" /> 
                           <div>Pubblicato con Successo!</div>
                           <p className="text-xs font-medium text-green-800/80">
                               {publishTarget.includes('albo') && `Albo Pretorio (ID #145). `}
                               {publishTarget.includes('app_io') && `App IO (Notifiche inviate a 2.100 cittadini).`}
                           </p>
                       </div>
                     ) : docStatus === 'validated_batch' ? (
                       <div className="bg-purple-50 text-purple-700 p-4 rounded-lg border border-purple-200 text-center font-bold text-sm space-y-1 shadow-sm animate-in zoom-in">
                           <Monitor className="w-5 h-5 mx-auto" /> 
                           <div>Elaborazione Batch Completata!</div>
                           <p className="text-xs font-medium text-purple-800/80">
                               50 Atti processati. 2 richiedono revisione manuale.
                           </p>
                           <button onClick={() => setDocStatus('draft')} className="text-xs font-bold text-purple-600 hover:underline mt-2 block">
                               Vai al Registro Revisioni
                           </button>
                       </div>
                     ) : (
                       <button disabled className="w-full bg-slate-100 text-slate-300 font-bold py-4 rounded-lg cursor-not-allowed border border-slate-200">In attesa di analisi</button>
                     )}
                   </div>
                </div>
             </div>
          </main>
        </div>
      </div>
    );
  }

  return null;
};

export default App;