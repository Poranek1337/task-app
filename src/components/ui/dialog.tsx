import { useEffect, useState } from 'react';

// Minimal shadcn/ui Dialog component
export const Dialog = ({ open, children }: any) => open ? children : null;

export const DialogContent = ({ open, children }: { open: boolean, children: any }) => {
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setVisible(true);
    } else if (visible) {
      const timeout = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [open]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur bg-black/30">
      <div className={`bg-white rounded-lg p-6 shadow-lg transition-all duration-300 ease-out ${open ? 'opacity-100 scale-100 animate-dialog-in' : 'opacity-0 scale-95 animate-dialog-out'}`}>{children}</div>
      <style>{`
        @keyframes dialog-in {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes dialog-out {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.95); }
        }
        .animate-dialog-in {
          animation: dialog-in 0.3s cubic-bezier(0.4,0,0.2,1) forwards;
        }
        .animate-dialog-out {
          animation: dialog-out 0.3s cubic-bezier(0.4,0,0.2,1) forwards;
        }
      `}</style>
    </div>
  );
};

export const DialogHeader = ({ children }: any) => <div className="mb-4">{children}</div>;
export const DialogTitle = ({ children }: any) => <h2 className="text-lg font-bold mb-2">{children}</h2>;
export const DialogFooter = ({ children }: any) => <div className="mt-4 flex justify-end gap-2">{children}</div>;
