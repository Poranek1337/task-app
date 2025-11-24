import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";

interface ConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  message?: string;
}

const ANIMATION_DURATION = 300;

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ open, onConfirm, onCancel, message }) => {
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    setVisible(open);
  }, [open]);

  const handleClose = (callback: () => void) => {
    setVisible(false);
    setTimeout(callback, ANIMATION_DURATION);
  };

  return (
    <Dialog open={visible}>
      <DialogContent open={visible}>
        <DialogHeader>
          <DialogTitle>Potwierdź usunięcie</DialogTitle>
        </DialogHeader>
        <div>{message || 'Czy na pewno chcesz usunąć to zadanie?'}</div>
        <DialogFooter>
          <Button variant="destructive" onClick={() => handleClose(onConfirm)}>Usuń</Button>
          <Button variant="outline" onClick={() => handleClose(onCancel)}>Anuluj</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
export default ConfirmDialog;
