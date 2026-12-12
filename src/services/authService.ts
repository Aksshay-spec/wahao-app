// G:\wahano-driver\src\services\authService.ts
import { API_BASE_URL } from '../config/api';

export interface CheckMobileResult {
  name: string;
}

// Asks the backend whether this mobile number belongs to a driver and is not blocked.
// Throws an Error with a message that can be shown to the user.
export async function checkDriverMobile(phone: string): Promise<CheckMobileResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/auth/driver/check-mobile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
      signal: controller.signal,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your internet connection and try again.');
  } finally {
    clearTimeout(timer);
  }

  let data: { success?: boolean; message?: string; driver?: { name?: string } } = {};

  try {
    data = await response.json();
  } catch {
    // no JSON body: handled below
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message ?? 'Something went wrong. Please try again.');
  }

  return { name: data.driver?.name ?? '' };
}