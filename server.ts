import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ADMIN_EMAIL = 'ekramul27002076@gmail.com';
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

// Session signing secret: use env or ephemeral in-memory key (never hardcoded)
const SIGNING_SECRET = process.env.PIN_SIGNING_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface PinHashRecord {
  salt: string;
  hash: string;
}

interface RateLimitState {
  attempts: number;
  lockedUntil: number | null;
}

// Runtime PIN store (when ADMIN_PIN env var is not configured)
let claimedPinRecord: PinHashRecord | null = null;
const rateLimitMap = new Map<string, RateLimitState>();

function loadFirebaseApiKey(): string {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { apiKey?: string };
      return parsed.apiKey || '';
    }
  } catch {
    // ignore
  }
  return '';
}

const FIREBASE_API_KEY = loadFirebaseApiKey();

function getClientKey(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0]?.trim()
      : req.socket.remoteAddress || 'unknown';
  return ip || 'unknown';
}

function hashPin(pin: string, saltHex?: string): PinHashRecord {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(pin, salt, 32).toString('hex');
  return { salt, hash: derived };
}

function constantTimeEquals(aHex: string, bHex: string): boolean {
  const aBuf = Buffer.from(aHex, 'hex');
  const bBuf = Buffer.from(bHex, 'hex');
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function verifyEnvPin(inputPin: string, envPin: string): boolean {
  const inputHash = crypto.createHash('sha256').update(inputPin).digest();
  const targetHash = crypto.createHash('sha256').update(envPin).digest();
  return crypto.timingSafeEqual(inputHash, targetHash);
}

function createPinGateToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ scope: 'admin_pin_gate', exp: expiresAt })).toString('base64url');
  const sig = crypto.createHmac('sha256', SIGNING_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyPinGateToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SIGNING_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { scope?: string; exp?: number };
    return parsed.scope === 'admin_pin_gate' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function isValidPinFormat(pin: unknown): pin is string {
  return typeof pin === 'string' && /^[a-zA-Z0-9]{4,12}$/.test(pin);
}

async function verifyFirebaseAdminToken(idToken: string): Promise<{ valid: boolean; email?: string }> {
  if (!idToken || !FIREBASE_API_KEY) {
    return { valid: false };
  }
  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!response.ok) return { valid: false };
    const data = (await response.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    if (!user || !user.emailVerified || user.email !== ADMIN_EMAIL) {
      return { valid: false };
    }
    return { valid: true, email: user.email };
  } catch {
    return { valid: false };
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Check PIN configuration and lockout status
  app.get('/api/pin/status', (req: Request, res: Response) => {
    const clientKey = getClientKey(req);
    const state = rateLimitMap.get(clientKey);
    const now = Date.now();
    let lockedUntil: number | null = null;
    let attempts = 0;

    if (state) {
      if (state.lockedUntil && state.lockedUntil > now) {
        lockedUntil = state.lockedUntil;
        attempts = state.attempts;
      } else if (state.lockedUntil && state.lockedUntil <= now) {
        rateLimitMap.delete(clientKey);
      } else {
        attempts = state.attempts;
      }
    }

    const envPin = process.env.ADMIN_PIN?.trim() || '';
    const source = envPin ? 'env' : claimedPinRecord ? 'claimed' : 'unset';

    res.json({
      configured: source !== 'unset',
      source,
      lockedUntil,
      remainingAttempts: Math.max(0, MAX_ATTEMPTS - attempts),
    });
  });

  // One-time bootstrap setup when no ADMIN_PIN env var or claimed hash exists
  app.post('/api/pin/setup', (req: Request, res: Response) => {
    const envPin = process.env.ADMIN_PIN?.trim() || '';
    if (envPin || claimedPinRecord) {
      res.status(409).json({ error: 'Admin PIN is already configured.' });
      return;
    }

    const { pin } = req.body as { pin?: unknown };
    if (!isValidPinFormat(pin)) {
      res.status(400).json({ error: 'PIN must be 4 to 12 alphanumeric characters.' });
      return;
    }

    claimedPinRecord = hashPin(pin);
    const gate = createPinGateToken();
    res.json({
      configured: true,
      verified: true,
      pinToken: gate.token,
      expiresAt: gate.expiresAt,
    });
  });

  // Verify PIN with server-side rate limiting and temporary lockout
  app.post('/api/pin/verify', (req: Request, res: Response) => {
    const clientKey = getClientKey(req);
    const now = Date.now();
    const state = rateLimitMap.get(clientKey) || { attempts: 0, lockedUntil: null };

    if (state.lockedUntil && state.lockedUntil > now) {
      res.status(429).json({
        error: 'Too many failed attempts. Temporarily locked out.',
        lockedUntil: state.lockedUntil,
        remainingAttempts: 0,
      });
      return;
    }

    const envPin = process.env.ADMIN_PIN?.trim() || '';
    if (!envPin && !claimedPinRecord) {
      res.status(400).json({ error: 'Admin PIN has not been set up yet.' });
      return;
    }

    const { pin } = req.body as { pin?: unknown };
    if (!isValidPinFormat(pin)) {
      res.status(400).json({ error: 'Invalid PIN format.' });
      return;
    }

    let isMatch = false;
    if (envPin) {
      isMatch = verifyEnvPin(pin, envPin);
    } else if (claimedPinRecord) {
      const candidate = hashPin(pin, claimedPinRecord.salt);
      isMatch = constantTimeEquals(candidate.hash, claimedPinRecord.hash);
    }

    if (!isMatch) {
      const nextAttempts = state.attempts + 1;
      const lockedUntil = nextAttempts >= MAX_ATTEMPTS ? now + LOCKOUT_DURATION_MS : null;
      rateLimitMap.set(clientKey, { attempts: nextAttempts, lockedUntil });
      res.status(lockedUntil ? 429 : 401).json({
        error: lockedUntil
          ? 'Maximum attempts exceeded. Locked for 5 minutes.'
          : 'Incorrect PIN.',
        lockedUntil,
        remainingAttempts: Math.max(0, MAX_ATTEMPTS - nextAttempts),
      });
      return;
    }

    rateLimitMap.delete(clientKey);
    const gate = createPinGateToken();
    res.json({
      verified: true,
      pinToken: gate.token,
      expiresAt: gate.expiresAt,
    });
  });

  // Verify an existing in-memory PIN gate token
  app.post('/api/pin/check-token', (req: Request, res: Response) => {
    const { pinToken } = req.body as { pinToken?: string };
    res.json({ valid: Boolean(pinToken && verifyPinGateToken(pinToken)) });
  });

  // Change PIN (requires verified Firebase Admin ID token + valid PIN gate token)
  app.post('/api/pin/change', async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization || '';
    const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const { currentPin, newPin, pinToken } = req.body as {
      currentPin?: unknown;
      newPin?: unknown;
      pinToken?: string;
    };

    if (!pinToken || !verifyPinGateToken(pinToken)) {
      res.status(403).json({ error: 'PIN session expired. Please re-verify PIN.' });
      return;
    }

    const firebaseCheck = await verifyFirebaseAdminToken(idToken);
    if (!firebaseCheck.valid) {
      res.status(403).json({ error: 'Authenticated verified administrator account required.' });
      return;
    }

    const envPin = process.env.ADMIN_PIN?.trim() || '';
    if (envPin) {
      res.status(409).json({
        error: 'PIN is currently managed by the ADMIN_PIN server environment secret. Update ADMIN_PIN in Secrets to change it.',
        managedByEnv: true,
      });
      return;
    }

    if (!isValidPinFormat(newPin)) {
      res.status(400).json({ error: 'New PIN must be 4 to 12 alphanumeric characters.' });
      return;
    }

    if (claimedPinRecord) {
      if (!isValidPinFormat(currentPin)) {
        res.status(400).json({ error: 'Current PIN is required.' });
        return;
      }
      const checkCurrent = hashPin(currentPin, claimedPinRecord.salt);
      if (!constantTimeEquals(checkCurrent.hash, claimedPinRecord.hash)) {
        res.status(401).json({ error: 'Current PIN is incorrect.' });
        return;
      }
    }

    claimedPinRecord = hashPin(newPin);
    const refreshedGate = createPinGateToken();
    res.json({
      updated: true,
      pinToken: refreshedGate.token,
      expiresAt: refreshedGate.expiresAt,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
