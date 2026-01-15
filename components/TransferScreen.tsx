'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TransferScreen() {
  const router = useRouter();
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('ນາວ ມອນທີບ ແສງທອງ ໂອນຈາກ u-money');
  const [showBalance, setShowBalance] = useState(false);
  const [error, setError] = useState('');

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount(value);
    if (value) {
      setError('');
    } else {
      setError('ກະລຸນາໃສ່ຈໍານວນເງິນ');
    }
  };

  const handleContinue = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError('ກະລຸນາໃສ່ຈໍານວນເງິນ');
      return;
    }

    // Navigate to confirmation screen with transaction data
    const transactionData = {
      bank: 'BCEL',
      recipient: 'LASUN VONGVEODEE MR',
      amount: parseFloat(amount),
      note: note,
    };

    router.push(`/confirm?${new URLSearchParams({
      bank: transactionData.bank,
      recipient: transactionData.recipient,
      amount: transactionData.amount.toString(),
      note: transactionData.note,
    }).toString()}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b">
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
        <h1 className="text-lg font-semibold">ໂອນເງິນໄປທະນາຄານ</h1>
        <button onClick={() => router.push('/scan')} className="p-2">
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
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v6M3 9h6" />
            <path d="M21 15v-6M15 21h6" />
          </svg>
        </button>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Account Balance */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600">ຍອດເງິນຂອງທ່ານ</span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">
              {showBalance ? '1,000,000 K' : '******* K'}
            </span>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-1"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {showBalance ? (
                  <>
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </>
                ) : (
                  <>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Bank */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600">ທະນາຄານ</span>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">BC</span>
            </div>
            <span className="font-semibold">BCEL</span>
          </div>
        </div>

        {/* Recipient */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600">ຜູ້ຮັບ</span>
          <span className="font-semibold">LASUN VONGVEODEE MR</span>
        </div>

        {/* Amount Input */}
        <div>
          <div
            className={`flex items-center border-2 rounded-lg px-4 py-3 ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="ຈໍານວນເງິນ"
              className="flex-1 outline-none text-lg"
            />
            <span className="text-gray-500 ml-2">₭</span>
          </div>
          {error && (
            <p className="text-red-500 text-sm mt-1">{error}</p>
          )}
          <div className="flex items-center gap-1 mt-2">
            <span className="text-sm text-gray-600">ເບິ່ງກໍານົດຂອງບັນຊີ</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-400"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
        </div>

        <div className="border-t pt-4">
          {/* Note Input */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">ເນື້ອໃນ</label>
            <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="flex-1 outline-none"
              />
              {note && (
                <button
                  onClick={() => setNote('')}
                  className="ml-2 p-1 rounded-full bg-gray-200"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <button
          onClick={handleContinue}
          className="w-full bg-gray-800 text-white py-4 rounded-lg font-semibold text-lg"
        >
          ສືບຕໍ່
        </button>
      </div>
      <div className="h-20" /> {/* Spacer for fixed button */}
    </div>
  );
}
