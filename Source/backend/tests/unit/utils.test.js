const { generateToken, verifyToken } = require('../../utils/jwt');
const { hashPassword, comparePassword } = require('../../utils/password');

describe('JWT Utils', () => {
  describe('generateToken', () => {
    test('should generate a valid JWT token', () => {
      const payload = { userId: 1, account: 'test@example.com' };
      const token = generateToken(payload);
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
    });
  });

  describe('verifyToken', () => {
    test('should verify a valid token', () => {
      const payload = { userId: 1, account: 'test@example.com' };
      const token = generateToken(payload);
      const decoded = verifyToken(token);
      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(1);
      expect(decoded.account).toBe('test@example.com');
    });

    test('should return null for invalid token', () => {
      const decoded = verifyToken('invalid-token');
      expect(decoded).toBeNull();
    });
  });
});

describe('Password Utils', () => {
  describe('hashPassword', () => {
    test('should hash a password', async () => {
      const password = 'password123';
      const hashed = await hashPassword(password);
      expect(hashed).toBeDefined();
      expect(hashed).not.toBe(password);
    });
  });

  describe('comparePassword', () => {
    test('should compare correct password', async () => {
      const password = 'password123';
      const hashed = await hashPassword(password);
      const isValid = await comparePassword(password, hashed);
      expect(isValid).toBe(true);
    });

    test('should reject incorrect password', async () => {
      const password = 'password123';
      const hashed = await hashPassword(password);
      const isValid = await comparePassword('wrongpassword', hashed);
      expect(isValid).toBe(false);
    });
  });
});
