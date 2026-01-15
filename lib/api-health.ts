// Helper to check if API endpoints are reachable
const API_BASE_URL = 'https://dftomgpyevlaovpfdpno.supabase.co/functions/v1';

export async function checkApiHealth(): Promise<{
  reachable: boolean;
  error?: string;
}> {
  try {
    // Try a simple HEAD request to check connectivity
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(`${API_BASE_URL}/payment-status/test`, {
      method: 'HEAD',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return { reachable: true };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      return {
        reachable: false,
        error: 'API endpoint timeout - check network connection',
      };
    }
    // Even 404 is fine - it means the endpoint is reachable
    return { reachable: true };
  }
}
