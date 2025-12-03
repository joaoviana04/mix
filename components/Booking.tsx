
import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, User, Music, CheckCircle, ArrowRight, ArrowLeft, FileAudio, X } from 'lucide-react';
import { ProjectFormData, BookingStep } from '../types';

interface BookingProps {
  isOpen: boolean;
  onClose: () => void;
}

const Booking: React.FC<BookingProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<BookingStep>(1);
  const [formData, setFormData] = useState<ProjectFormData>({
    name: '',
    email: '',
    artistName: '',
    genre: '',
    vibe: [],
    references: '',
    files: [],
    notes: ''
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const vibeOptions = [
    "Moderno & Limpo", "Quente & Vintage", "Agressivo & Punchy", 
    "Cinemático", "Lo-Fi", "Vocal à Frente", "Wide & Espaçoso"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleVibe = (vibe: string) => {
    setFormData(prev => {
      const vibes = prev.vibe.includes(vibe) 
        ? prev.vibe.filter(v => v !== vibe)
        : [...prev.vibe, vibe];
      return { ...prev, vibe: vibes };
    });
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4) as BookingStep);
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1) as BookingStep);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setTimeout(() => {
      nextStep(); // Go to success step
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md overflow-y-auto animate-fade-in">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-6 right-6 z-[110] p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl">
          
          <div className="mb-8 text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">Inicie Sua Sessão</h2>
            <p className="text-gray-400">Conte-nos sobre o seu projeto. Vamos criar algo lendário.</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12 relative h-1 bg-gray-800 rounded-full mx-auto max-w-2xl">
            <div 
              className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full transition-all duration-500"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
            <div className="flex justify-between absolute w-full -top-3">
              {[1, 2, 3, 4].map((s) => (
                <div 
                  key={s}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${s <= step ? 'bg-indigo-600 text-white scale-110' : 'bg-gray-800 text-gray-500'}`}
                >
                  {s === 4 ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
          </div>

          {/* Form Container */}
          <div className="bg-neutral-900 border border-white/10 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col animate-scale-in">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none"></div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
              
              {/* STEP 1: CONTACT */}
              {step === 1 && (
                <div className="flex-1 animate-fade-in-up">
                  <div className="flex items-center space-x-3 mb-8 text-indigo-400">
                    <User className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase tracking-wider">Identidade</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Seu Nome</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-indigo-500 focus:outline-none transition-colors"
                          placeholder="João Silva"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Email Profissional</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-indigo-500 focus:outline-none transition-colors"
                          placeholder="joao@exemplo.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Nome do Artista / Banda</label>
                      <input 
                        type="text" 
                        name="artistName"
                        value={formData.artistName}
                        onChange={handleInputChange}
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-indigo-500 focus:outline-none transition-colors"
                        placeholder="The Midnight Riders"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: VISION QUIZ */}
              {step === 2 && (
                <div className="flex-1 animate-fade-in-up">
                  <div className="flex items-center space-x-3 mb-8 text-indigo-400">
                    <Music className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase tracking-wider">A Visão Sônica</h3>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-gray-400">Que "Vibe" procura para esta mistura? (Selecione múltiplas)</label>
                      <div className="flex flex-wrap gap-3">
                        {vibeOptions.map(v => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => toggleVibe(v)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${formData.vibe.includes(v) ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 border-transparent' : 'bg-black/30 text-gray-400 border border-white/10 hover:border-white/30'}`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Referências (Links Spotify/YouTube ou nomes)</label>
                      <textarea 
                        name="references"
                        value={formData.references}
                        onChange={handleInputChange}
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-indigo-500 focus:outline-none transition-colors h-24 resize-none"
                        placeholder="Ex: Quero a bateria como no álbum 'Thriller' e os vocais como a Billie Eilish..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: UPLOAD */}
              {step === 3 && (
                <div className="flex-1 animate-fade-in-up">
                  <div className="flex items-center space-x-3 mb-8 text-indigo-400">
                    <UploadCloud className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase tracking-wider">Arquivos do Projeto</h3>
                  </div>

                  <div 
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-white/20 bg-black/30'}`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleFileDrop}
                  >
                    <input 
                      type="file" 
                      multiple 
                      ref={fileInputRef}
                      className="hidden" 
                      onChange={handleFileSelect}
                    />
                    <div className="flex flex-col items-center justify-center space-y-4">
                      <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center">
                        <UploadCloud className="w-8 h-8 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium text-lg">Arraste seus arquivos aqui</p>
                        <p className="text-gray-500 text-sm mt-1">Stems, Demos, ou Notas (WAV, MP3, PDF)</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-medium transition-colors"
                      >
                        Selecionar Arquivos
                      </button>
                    </div>
                  </div>

                  {/* File List */}
                  {formData.files.length > 0 && (
                    <div className="mt-6 space-y-2 max-h-40 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700">
                      {formData.files.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-neutral-800 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileAudio className="w-4 h-4 text-indigo-400" />
                            <span className="text-sm text-gray-300 truncate max-w-[200px]">{file.name}</span>
                            <span className="text-xs text-gray-600">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeFile(idx)}
                            className="text-gray-500 hover:text-red-400"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: SUCCESS */}
              {step === 4 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center animate-scale-in">
                  <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Solicitação Recebida!</h3>
                  <p className="text-gray-400 max-w-md">
                    Obrigado, {formData.name.split(' ')[0]}. Recebi os detalhes do seu projeto. 
                    Vou analisar seus arquivos e entrarei em contato pelo email <span className="text-white">{formData.email}</span> em até 24 horas.
                  </p>
                  <button 
                    type="button"
                    onClick={() => {
                       onClose();
                       // Reset after closing is handled by component remount/state logic if needed, 
                       // but for now close is enough.
                       setTimeout(() => {
                           setStep(1);
                           setFormData({ name: '', email: '', artistName: '', genre: '', vibe: [], references: '', files: [], notes: '' });
                       }, 500);
                    }}
                    className="mt-8 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-medium transition-colors"
                  >
                    Voltar ao Site
                  </button>
                </div>
              )}

              {/* Navigation Buttons */}
              {step < 4 && (
                <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
                  {step > 1 ? (
                    <button 
                      type="button" 
                      onClick={prevStep}
                      className="flex items-center text-gray-400 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
                    </button>
                  ) : <div></div>}
                  
                  <button 
                    type={step === 3 ? "submit" : "button"}
                    onClick={step === 3 ? undefined : nextStep}
                    className="flex items-center bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transform hover:scale-105"
                  >
                    {step === 3 ? 'Finalizar Solicitação' : 'Próximo'}
                    {step !== 3 && <ArrowRight className="w-4 h-4 ml-2" />}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
