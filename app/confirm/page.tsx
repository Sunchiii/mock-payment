'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { markPaymentAsPaid, subscribeToPaymentEvents, type PaymentStatus } from '@/lib/api';

function ConfirmContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [transactionId] = useState(() => {
    // Generate a transaction ID
    return crypto.randomUUID();
  });
  const [status, setStatus] = useState<PaymentStatus>('PENDING');

  const bank = searchParams.get('bank') || 'BCEL';
  const recipient = searchParams.get('recipient') || '';
  const amount = searchParams.get('amount') || '0';
  const note = searchParams.get('note') || '';

  useEffect(() => {
    // Subscribe to payment events via SSE
    const eventSource = subscribeToPaymentEvents(transactionId, (event) => {
      setStatus(event.status);
      if (event.status === 'PAID') {
        // Navigate to success page or show success message
        setTimeout(() => {
          router.push(`/status?transactionId=${transactionId}&status=${event.status}`);
        }, 1000);
      }
    });

    return () => {
      eventSource.close();
    };
  }, [transactionId, router]);

  const handleConfirm = async () => {
    try {
      // Mark payment as paid (for testing)
      await markPaymentAsPaid({ transactionId });
      setStatus('PAID');
      router.push(`/status?transactionId=${transactionId}&status=PAID`);
    } catch (error) {
      console.error('Error confirming payment:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b">
        <button onClick={() => router.back()} className="p-2">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold">
          ຢືນຢັນການເຮັດທຸລະກຳ
        </h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="px-4 py-6">
        <h2 className="text-lg font-semibold mb-4">ລາຍລະອຽດການເຮັດທຸລະກຳ</h2>

        <div className="space-y-4">
          {/* Service */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ບໍລິການ</span>
            <span className="font-semibold">ໂອນເງິນໄປທະນາຄານ</span>
          </div>

          {/* Bank */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ທະນາຄານ</span>
            <span className="font-semibold">ທະນາຄານການຄ້າຕ່າງປະເທດລາວ ມະຫາຊົນ</span>
          </div>

          {/* Recipient Name */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ຊື່ຜູ້ຮັບ</span>
            <span className="font-semibold">{recipient}</span>
          </div>

          {/* Amount */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ຈໍານວນເງິນ</span>
            <span className="font-semibold">{amount} K</span>
          </div>

          {/* Fee */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ຄ່າທໍານຽມ</span>
            <span className="font-semibold text-green-600">ຟຣີ</span>
          </div>

          {/* Content */}
          <div className="flex justify-between items-start">
            <span className="text-gray-600">ເນື້ອໃນ</span>
            <span className="font-semibold text-right max-w-[60%]">{note}</span>
          </div>

          {/* Total Amount */}
          <div className="flex justify-between items-center pt-4 border-t">
            <span className="text-gray-600 font-semibold">ຈໍານວນເງິນທັງຫມົດ</span>
            <span className="font-bold text-lg">{amount} K</span>
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <button
          onClick={handleConfirm}
          className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg"
        >
          ຢືນຢັນ
        </button>
      </div>
      <div className="h-20" /> {/* Spacer for fixed button */}
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
      <ConfirmContent />
    </Suspense>
  );
}
