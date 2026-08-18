const isProduction = process.env.NODE_ENV === 'production';

const validateEnv = () => {
  const required = ['MONGODB_URI', 'JWT_SECRET'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  if (process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long');
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  if (!/^\d+[smhdw]$/i.test(expiresIn)) {
    throw new Error('JWT_EXPIRES_IN must be a valid duration (e.g. 7d, 24h, 60m)');
  }

  if (isProduction && !process.env.CLIENT_URL) {
    throw new Error('CLIENT_URL is required in production');
  }
};

export { isProduction, validateEnv };

export default { isProduction, validateEnv };
