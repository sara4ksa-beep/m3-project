// Production Environment Configuration
export const productionConfig = {
  // Database Configuration
  database: {
    url: process.env.DATABASE_URL || "postgresql://username:password@localhost:5432/production-database",
    ssl: process.env.NODE_ENV === 'production',
    connectionLimit: 10
  },

  // Email Configuration
  email: {
    service: 'gmail',
    user: 'm3roodi@gmail.com',
    password: process.env.GMAIL_APP_PASSWORD || 'your-production-gmail-app-password',
    from: '"معروضي" <m3roodi@gmail.com>',
    adminEmail: process.env.ADMIN_EMAIL || 'admin@your-production-domain.com'
  },

  // TAP Payment Configuration
  tap: {
    secretKey: process.env.TAP_SECRET_KEY || 'sk_live_your_live_secret_key_here',
    publicKey: process.env.TAP_PUBLIC_KEY || 'pk_live_your_live_public_key_here',
    apiUrl: process.env.TAP_API_URL || 'https://api.tap.company/v2',
    merchantId: process.env.TAP_MERCHANT_ID || 'your_merchant_id_here',
    username: process.env.TAP_USERNAME || 'your_username_here',
    password: process.env.TAP_PASSWORD || 'your_password_here',
    apiKey: process.env.TAP_API_KEY || 'your_api_key_here'
  },

  // Application Configuration
  app: {
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://your-production-domain.com',
    name: process.env.NEXT_PUBLIC_APP_NAME || 'معروضي - نظام طلب المعاريض الرسمية',
    environment: 'production'
  },

  // Security Configuration
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your-production-jwt-secret-key',
    encryptionKey: process.env.ENCRYPTION_KEY || 'your-production-encryption-key',
    bcryptRounds: 12
  },

  // Admin Configuration
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@your-production-domain.com',
    password: process.env.ADMIN_PASSWORD || 'your-secure-admin-password'
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    enableDebug: process.env.ENABLE_DEBUG_LOGGING === 'true' || false,
    enableConsoleLogs: true,
    enableFileLogs: true
  },

  // Bank Account Details (Production)
  bank: {
    name: 'مصرف الراجحي',
    accountNumber: '358608010441994',
    iban: 'SA2980000358608010441994',
    accountHolder: 'مؤسسة ابراج السماء للخدمات'
  }
};

// Export default configuration
export default productionConfig;
