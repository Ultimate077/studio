// src/components/auth/PayRegistrationDialog.tsx
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { DollarSign } from 'lucide-react';

type PayRegistrationDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onPaymentSuccess: () => void;
}

export default function PayRegistrationDialog({ isOpen, onOpenChange, onPaymentSuccess }: PayRegistrationDialogProps) {
  const { toast } = useToast();
  const registrationFee = 50; // Example fee

  const handlePayment = () => {
    // Simulate payment processing
    toast({
      title: 'Payment Successful!',
      description: `Your registration fee of $${registrationFee} has been paid. Welcome aboard!`,
    });
    onPaymentSuccess();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Registration</DialogTitle>
          <DialogDescription>
            To secure your position as a contestant, please pay the one-time registration fee.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Registration Fee</p>
            <p className="text-4xl font-bold">${registrationFee}</p>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handlePayment} className="w-full">
            <DollarSign className="mr-2 h-4 w-4" /> Pay and Complete Registration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
