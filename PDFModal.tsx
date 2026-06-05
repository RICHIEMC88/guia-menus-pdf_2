import React, { useRef, useState } from 'react';
import { X, Download, Loader2 } from 'lucide-react';
import { Restaurant } from '../data/menu';
import { SimpleCityGuidePDF } from './SimpleCityGuidePDF';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurants: Restaurant[];
  cityName: string;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, restaurants, cityName }) => {
  const guideRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (!guideRef.current || isGenerating) return;
    
    setIsGenerating(true);
    try {
      // Calculamos la altura real para capturar TODO el contenido (Home + Menús)
      const canvas = await html2canvas(guideRef.current, {
        scale: 1.5, // Bajamos un poco la escala para evitar crashes si el PDF es gigante
        backgroundColor: '#fff4ef',
        useCORS: true,
        logging: false,
        windowWidth: 750,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'letter'
      });
      
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`guia-comida-${cityName.toLowerCase()}.pdf`);
      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);
      
    } catch (error) {
      console.error('Error:', error);
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white w-full max-w-[900px] rounded-[32px] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-zinc-50">
          <div>
            <h3 className="text-2xl font-black tracking-tight">Guía PDF de {cityName}</h3>
            <p className="text-sm text-zinc-500 font-bold">Un catálogo completo de los mejores restaurantes</p>
          </div>
          <div className="flex gap-3">
             <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="bg-[#FF441F] text-white px-6 py-3 rounded-full text-sm font-black hover:bg-[#E63E1C] transition-all flex items-center gap-2"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
              {isGenerating ? 'Generando...' : 'Descargar Guía'}
            </button>
            <button onClick={onClose} className="p-3 bg-zinc-200 rounded-full hover:bg-zinc-300 transition"><X size={20} /></button>
          </div>
        </div>
        <div className="overflow-y-auto p-10 flex justify-center bg-zinc-100">
           <div ref={guideRef} className="shadow-2xl">
              <SimpleCityGuidePDF restaurants={restaurants} cityName={cityName} />
           </div>
        </div>
      </div>
    </div>
  );
};
