'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ScanPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'scan' | 'myqr'>('scan');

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
        <h1 className="flex-1 text-center text-lg font-semibold">ສະແກນ QR</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('scan')}
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'scan'
              ? 'text-orange-500 border-b-2 border-orange-500'
              : 'text-gray-500'
          }`}
        >
          ສະແກນ QR
        </button>
        <button
          onClick={() => setActiveTab('myqr')}
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'myqr'
              ? 'text-orange-500 border-b-2 border-orange-500'
              : 'text-gray-500'
          }`}
        >
          QR ຂອງຂ້ອຍ
        </button>
      </div>

      {activeTab === 'scan' ? (
        <>
          {/* Instructions */}
          <div className="px-4 py-4">
            <p className="text-gray-600 text-center">
              ສະແກນລະຫັດເພື່ອຈ່າຍເງິນ, ໂອນເງິນ
            </p>
          </div>

          {/* Payment Providers */}
          <div className="px-4 mb-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-around">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">LN</span>
                </div>
                <span className="font-semibold">LAPNet</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">U</span>
                </div>
                <span className="font-semibold">U-money</span>
              </div>
            </div>
          </div>

          {/* QR Scanner Area */}
          <div className="flex-1 flex items-center justify-center px-4 py-8">
            <div className="relative w-full max-w-sm aspect-square">
              {/* Scanner Frame */}
              <div className="absolute inset-0 border-4 border-blue-500 rounded-lg">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-500 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-blue-500 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-500 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-blue-500 rounded-br-lg" />
              </div>
              {/* Placeholder for camera view */}
              <div className="absolute inset-4 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-gray-400 text-sm">Camera View</div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="px-4 py-4 text-center">
            <p className="text-gray-600 mb-4">ຍ້າຍກ້ອງຖ່າຍຮູບໄປທີ່ QR</p>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <button className="flex items-center gap-2 bg-black text-white px-4 py-3 rounded-lg">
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
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <span>ເລືອກຮູບພາບ</span>
              </button>
              <button className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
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
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="text-center">
            <div className="w-64 h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <div className="text-gray-400">QR Code</div>
            </div>
            <p className="text-gray-600">My QR Code</p>
          </div>
        </div>
      )}
    </div>
  );
}
