/**
 * Form adapter. The contact form calls `submitBookingForm`. Right now it just
 * simulates a delay — when you have an endpoint (Web3Forms, Resend, your own
 * backend), swap the implementation here. Pages don't care about the provider.
 */

export interface BookingFormData {
  name: string;
  venue: string;
  date: string;
  message: string;
}

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

export async function submitBookingForm(_data: BookingFormData): Promise<SubmitResult> {
  // Mock: simulate a network roundtrip so the UI's loading state feels real.
  await new Promise((r) => setTimeout(r, 1100));
  return { ok: true };
}
