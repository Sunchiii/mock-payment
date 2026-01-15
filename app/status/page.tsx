'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { getPaymentStatus, subscribeToPaymentEvents, type PaymentStatus } from '@/lib/api';

function StatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const transactionId = searchParams.get('transactionId') || '';
  const [status, setStatus] = useState<PaymentStatus>(
    (searchParams.get('status') as PaymentStatus) || 'PENDING'
  );
  const [isPolling, setIsPolling] = useState(false);

  useEffect(() => {
    if (!transactionId) return;

    // Option 1: Use SSE (Server-Sent Events) - only if not polling
    let eventSource: EventSource | null = null;
    if (!isPolling) {
      eventSource = subscribeToPaymentEvents(
        transactionId,
        (event) => {
          setStatus(event.status);
          if (event.status === 'PAID' || event.status === 'FAILED') {
            eventSource?.close();
          }
        },
        (error) => {
          console.warn('SSE connection failed, consider using polling mode');
          // Optionally switch to polling on SSE failure
        }
      );
    }

    // Option 2: Polling (fallback or alternative)
    let pollingInterval: NodeJS.Timeout | null = null;
    if (isPolling) {
      // Initial poll
      getPaymentStatus(transactionId).then((response) => {
        setStatus(response.status);
      }).catch((error) => {
        console.error('Error polling payment status:', error);
      });

      pollingInterval = setInterval(async () => {
        try {
          const response = await getPaymentStatus(transactionId);
          setStatus(response.status);
          if (response.status === 'PAID' || response.status === 'FAILED') {
            if (pollingInterval) clearInterval(pollingInterval);
          }
        } catch (error) {
          console.error('Error polling payment status:', error);
          // Continue polling even on error (might be temporary network issue)
        }
      }, 2000); // Poll every 2 seconds
    }

    return () => {
      if (eventSource) eventSource.close();
      if (pollingInterval) clearInterval(pollingInterval);
    };
  }, [transactionId, isPolling]);

  const getStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case 'PAID':
        return 'text-green-600 bg-green-50';
      case 'FAILED':
        return 'text-red-600 bg-red-50';
      case 'CANCELLED':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-orange-600 bg-orange-50';
    }
  };

  const getStatusText = (status: PaymentStatus) => {
    switch (status) {
      case 'PAID':
        return 'ຈ່າຍແລ້ວ';
      case 'FAILED':
        return 'ລົ້ມເຫລວ';
      case 'CANCELLED':
        return 'ຍົກເລີກ';
      default:
        return 'ກຳລັງດຳເນີນການ';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b">
        <button onClick={() => router.push('/')} className="p-2">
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
          ສະຖານະການຈ່າຍເງິນ
        </h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Transaction ID */}
          <div className="mb-6">
            <label className="block text-gray-600 text-sm mb-2">
              Transaction ID
            </label>
            <div className="bg-gray-50 p-3 rounded-lg font-mono text-sm break-all">
              {transactionId}
            </div>
          </div>

          {/* Status */}
          <div className="mb-6">
            <label className="block text-gray-600 text-sm mb-2">ສະຖານະ</label>
            <div
              className={`p-4 rounded-lg text-center font-semibold ${getStatusColor(
                status
              )}`}
            >
              {getStatusText(status)}
            </div>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center justify-center mb-8">
            {status === 'PENDING' && (
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500" />
            )}
            {status === 'PAID' && (
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
            {status === 'FAILED' && (
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </div>
            )}
          </div>

          {/* Polling Toggle */}
          <div className="mb-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPolling}
                onChange={(e) => setIsPolling(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-600">
                Use Polling (instead of SSE)
              </span>
            </label>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={() => router.push('/')}
              className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold"
            >
              ກັບໄປຫາຫນ້າຫຼັກ
            </button>
            {status === 'PENDING' && (
              <button
                onClick={() => {
                  // Refresh status
                  if (transactionId) {
                    getPaymentStatus(transactionId).then((response) => {
                      setStatus(response.status);
                    });
                  }
                }}
                className="w-full bg-gray-100 text-gray-800 py-3 rounded-lg font-semibold"
              >
                ອັບເດດສະຖານະ
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StatusPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
      <StatusContent />
    </Suspense>
  );
}
