const API_BASE_URL = 'https://dftomgpyevlaovpfdpno.supabase.co/functions/v1';

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED';

export interface PaymentStatusResponse {
  transactionId: string;
  status: PaymentStatus;
}

export interface PaymentEventResponse {
  status: PaymentStatus;
}

export interface MarkPaidRequest {
  transactionId: string;
}

// Check Transaction Status (Polling)
export async function getPaymentStatus(
  transactionId: string
): Promise<PaymentStatusResponse> {
  const response = await fetch(
    `${API_BASE_URL}/payment-status/${transactionId}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch payment status');
  }
  return response.json();
}

// Payment Events (SSE)
export function subscribeToPaymentEvents(
  transactionId: string,
  onEvent: (event: PaymentEventResponse) => void,
  onError?: (error: Event) => void
): EventSource {
  const eventSource = new EventSource(
    `${API_BASE_URL}/payment-events/${transactionId}`
  );

  eventSource.onmessage = (event) => {
    try {
      const data: PaymentEventResponse = JSON.parse(event.data);
      onEvent(data);
    } catch (error) {
      console.error('Error parsing SSE event:', error);
    }
  };

  eventSource.onerror = (error) => {
    console.error('SSE error:', error);
    if (onError) {
      onError(error);
    }
    // Don't close automatically - let the caller decide
  };

  return eventSource;
}

// Mark Payment as Paid
export async function markPaymentAsPaid(
  request: MarkPaidRequest
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/mark-paid`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('Failed to mark payment as paid');
  }
}
