// Better-auth React client. `baseURL: /api/auth` leaves the Vite dev-server
// proxy (configured in vite.config.ts) to forward requests to the Node backend.
// In production, the static bundle is served by nginx which also proxies
// `/api` to the backend — same relative path works in both setups.

import { createAuthClient } from 'better-auth/react';
import { emailOTPClient } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
    baseURL: '/api/auth',
    plugins: [emailOTPClient()],
});
