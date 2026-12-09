function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

module.exports = {
  SECRET_KEY: requiredEnv('JWT_SECRET'),
  EXP_JWT: process.env.JWT_EXPIRES_IN || '1d',
  Host: process.env.SMTP_HOST || 'smtp.sparkpostmail.com',
  Port: Number(process.env.SMTP_PORT || 587),
  Username: process.env.SMTP_USERNAME,
  Password: process.env.SMTP_PASSWORD
};
