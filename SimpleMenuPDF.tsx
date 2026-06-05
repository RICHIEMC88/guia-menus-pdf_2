import React, { useRef, useState } from 'react';
import { X, Download, Loader2 } from 'lucide-react';
import { MenuItem } from '../data/menu';
import { SimpleMenuPDF } from './SimpleMenuPDF';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface PDFModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  restaurantName: string;
}

export const PDFModal: React.FC<PDFModalProps> = ({ isOpen, onClose, items, restaurantName }) => {
  const printableRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (!printableRef.current || isGenerating) return;
    
    setIsGenerating(true);
    try {
      // Capturar el contenido del menú
      const canvas = await html2canvas(printableRef.current, {
        scale: 2,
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
      
      pdf.save(`${restaurantName.replace(/\s+/g, '-').toLowerCase()}-menu.pdf`);
      
      // Cerrar modal después de descargar
      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);
      
    } catch (error) {
      console.error('Error al generar PDF:', error);
      alert('Ocurrió un error al generar el PDF. Por favor, inténtalo de nuevo.');
      setIsGenerating(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 animate-in fade-in duration-300 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-[900px] rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="text-2xl font-bold">Menú de {restaurantName}</h3>
            <p className="text-sm text-gray-500 mt-1">El PDF se descargará automáticamente al hacer clic</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors shadow-md disabled:opacity-50 flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <Download size={18} />
                  Descargar PDF
                </>
              )}
            </button>
            <button
              onClick={onClose}
              disabled={isGenerating}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
        
        <div className="overflow-y-auto p-6 bg-gray-50 flex justify-center">
          <div ref={printableRef} style={{ width: '100%' }}>
            <SimpleMenuPDF items={items} restaurantName={restaurantName} />
          </div>
        </div>
        
        <div className="sticky bottom-0 bg-white p-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            El PDF se descarga como imagen. Si necesitas texto seleccionable, usa "Guardar como PDF" en tu navegador.
          </p>
        </div>
      </div>
    </div>
  );
};
