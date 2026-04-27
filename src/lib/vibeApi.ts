const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4015';

export type CommerceCreateCodeInput = {
  email: string;
  order_id: string;
  product_id: string;
};

export type CommerceCreateCodeResponse = {
  code?: string;
  message?: string;
  idempotent?: boolean;
  error?: string;
};

export type PaystackVerifyResponse = {
  status?: boolean;
  message?: string;
  data?: Record<string, unknown>;
};

export type EntitlementStatusResponse = {
  active: boolean;
  status: 'ACTIVE' | 'SUSPENDED' | 'REVOKED' | null;
  source: 'ADMIN' | 'WEBSITE' | null;
  code: string | null;
};

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  token?: string;
  body?: unknown;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const vibeApi = {
  verifyPaystack: (reference: string) =>
    request<PaystackVerifyResponse>('/paystack/verify', {
      method: 'POST',
      body: { reference }
    }),

  createAccessCodeFromPurchase: (payload: CommerceCreateCodeInput) =>
    request<CommerceCreateCodeResponse>('/commerce/create-access-code', {
      method: 'POST',
      body: payload
    }),

  redeemAccessCode: (code: string, token?: string) =>
    request('/access-keys/redeem', {
      method: 'POST',
      token,
      body: { code }
    }),

  entitlementStatus: (token: string) =>
    request<EntitlementStatusResponse>('/entitlements/status', {
      token
    }),

  profileAccessStatus: (token?: string) =>
    request('/profile/access-status', {
      token
    })
};
