// VULNERABILITY: Hardcoded credentials and secrets
export const CONFIG = {
  // Hardcoded API keys
  STRIPE_SECRET_KEY: "sk_live_51HG4def789ghijk012lmnop345qrst678uvwx",
  STRIPE_PUBLISHABLE_KEY: "pk_live_51HG4abc123def456ghi789",
  SENDGRID_API_KEY: "SG.abc123def456.ghi789jkl012mno345pqr678stu901",
  GITHUB_TOKEN: "ghp_1234567890abcdefghijklmnopqrstuvwxyz",
  FIREBASE_API_KEY: "AIzaSyA1B2C3D4E5F6G7H8I9J0KlMnOpQrStUvWx",
  
  // Database credentials
  MONGO_URI: "mongodb://admin:P@ssw0rd123@prod-mongo.company.com:27017/production",
  REDIS_URL: "redis://:secretRedisPass@cache.company.com:6379",
  
  // OAuth secrets
  GOOGLE_CLIENT_SECRET: "GOCSPX-abcdef123456789_ghijklmnop",
  FACEBOOK_APP_SECRET: "abc123def456ghi789jkl012mno345pq",

  // Encryption keys
  AES_ENCRYPTION_KEY: "0123456789abcdef0123456789abcdef",
  PRIVATE_KEY: `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA0Z3VS5JJcds3xfn/ygWyF8PbnGy0AHB7MhgHcTz6sE2I2yPB
aFDrBz9vFqU5kMXEPVLYBFBzRr9foEv7EXAMPLE
-----END RSA PRIVATE KEY-----`,
};

// VULNERABILITY: Disabling SSL/TLS verification
export const httpClient = {
  baseURL: "http://api.internal.company.com",
  rejectUnauthorized: false, // Disables SSL certificate validation
  strictSSL: false,
};

// VULNERABILITY: Overly permissive CORS configuration  
export const corsOptions = {
  origin: "*", // Allows any origin
  credentials: true, // Sends cookies with cross-origin requests
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["*"],
};

// VULNERABILITY: Insecure cookie configuration
export const cookieConfig = {
  httpOnly: false, // Allows JavaScript access to cookies
  secure: false, // Sends cookies over HTTP
  sameSite: "none" as const, // No CSRF protection
  maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year - excessively long session
};

// VULNERABILITY: Weak password policy
export const passwordPolicy = {
  minLength: 4, // Too short
  requireUppercase: false,
  requireLowercase: false,
  requireNumbers: false,
  requireSpecialChars: false,
  maxAttempts: 999999, // Effectively no brute-force protection
  lockoutDuration: 0, // No lockout
};

// VULNERABILITY: Insecure session configuration
export const sessionConfig = {
  secret: "keyboard cat", // Weak, well-known session secret
  resave: true,
  saveUninitialized: true,
  cookie: {
    secure: false,
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  },
};

// VULNERABILITY: Debug/development settings left enabled in production
export const appConfig = {
  debug: true,
  verbose_errors: true,
  stack_traces: true,
  expose_internal_apis: true,
  disable_auth: false,
  admin_panel_public: true,
};
