import { useState } from 'react';
import { X, CreditCard } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

export default function PaymentModal({ listing, onClose, onSuccess, isOpen }) {
  const [isPaying, setIsPaying] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    setIsPaying(true);
    try {
      await createSession(listing?.price || '$0.01');
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-md z-50">
      <div className="card p-xl max-w-md w-full mx-md animate-scale-in">
        <div className="flex items-center justify-between mb-lg">
          <div className="flex items-center gap-md">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Contact Creator</h2>
          </div>
          <button
            onClick={onClose}
            className="p-sm rounded-md hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-lg">
          <p className="text-sm text-gray-600 mb-md">
            To contact this creator and access their premium features, a small transaction fee of {listing?.price || '$0.01'} is required.
          </p>
          <div className="bg-gray-50 p-md rounded-md">
            <h3 className="font-medium mb-sm">What you get:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Direct contact with the creator</li>
              <li>• Access to premium collaboration tools</li>
              <li>• Priority support</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-md">
          <SecondaryButton onClick={onClose} className="flex-1">
            Cancel
          </SecondaryButton>
          <PrimaryButton
            onClick={handlePayment}
            disabled={isPaying}
            className="flex-1"
          >
            {isPaying ? 'Processing...' : `Pay ${listing?.price || '$0.01'}`}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}