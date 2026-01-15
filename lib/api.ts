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
  transactionId: string,
  timeout: number = 10000
): Promise<PaymentStatusResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${API_BASE_URL}/payment-status/${transactionId}`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch payment status: ${response.statusText}`);
    }
    return response.json();
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout: Payment status endpoint took too long to respond');
    }
    throw error;
  }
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

  let connectionTimeout: NodeJS.Timeout;
  let hasReceivedData = false;

  // Set a timeout for initial connection
  connectionTimeout = setTimeout(() => {
    if (!hasReceivedData && eventSource.readyState === EventSource.CONNECTING) {
      console.warn('SSE connection timeout - endpoint may be unreachable');
      eventSource.close();
      if (onError) {
        onError(new Event('timeout'));
      }
    }
  }, 15000); // 15 second timeout for initial connection

  eventSource.onopen = () => {
    clearTimeout(connectionTimeout);
    hasReceivedData = true;
    console.log('SSE connection opened');
  };

  eventSource.onmessage = (event) => {
    clearTimeout(connectionTimeout);
    hasReceivedData = true;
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
    // Close on error to prevent hanging connections
    if (eventSource.readyState === EventSource.CLOSED) {
      clearTimeout(connectionTimeout);
    }
  };

  return eventSource;
}

// Mark Payment as Paid
export async function markPaymentAsPaid(
  request: MarkPaidRequest,
  timeout: number = 10000
): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_BASE_URL}/mark-paid`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to mark payment as paid: ${response.statusText}`);
    }
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout: Mark paid endpoint took too long to respond');
    }
    throw error;
  }
}
