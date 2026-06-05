import { useState, useRef } from 'react';
import { Download } from 'lucide-react';
import { MenuItem } from '../data/menu';
import { SimpleMenuPDF } from './SimpleMenuPDF';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface DownloadButtonProps {
  items: MenuItem[];
  restaurantName: string;
}

export const DownloadButton = ({ items, restaurantName }: DownloadButtonProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const hiddenRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (isGenerating || !hiddenRef.current) return;
    setIsGenerating(true);
    
    try {
      // Wait for next render to ensure the content is ready
      await new Promise(resolve => setTimeout(resolve, 200));

      if (hiddenRef.current) {
        const canvas = await html2canvas(hiddenRef.current, {
          scale: 2,
          backgroundColor: '#ffffff',
          useCORS: true,
          logging: false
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
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error al generar el PDF. Por favor, inténtalo de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <button
        onClick={handleDownload}
        disabled={isGenerating}
        className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed z-50"
      >
        <Download size={18} />
        {isGenerating ? 'Generando PDF...' : 'Descargar Menú PDF'}
      </button>
      
      {/* Hidden container used for PDF generation */}
      <div 
        ref={hiddenRef}
        style={{ 
          position: 'absolute', 
          left: -9999, 
          top: -9999,
          visibility: 'hidden',
          pointerEvents: 'none'
        }}
      >
        <SimpleMenuPDF items={items} restaurantName={restaurantName} />
      </div>
    </>
  );
};
