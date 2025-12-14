import { AuthService } from '../authService';
import { User } from '../../models/UserModel';
import bcrypt from 'bcryptjs';

// Mock the User model
jest.mock('../../models/UserModel', () => ({
  User: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      const mockUser = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        username: 'testuser',
        email: 'test@example.com',
        role: 'user',
        created_at: new Date(),
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          username: 'testuser',
          email: 'test@example.com',
          role: 'user',
          created_at: new Date(),
        }),
      };

      (User.findOne as jest.Mock).mockResolvedValueOnce(null);
      (User.create as jest.Mock).mockResolvedValueOnce(mockUser);

      const result = await authService.register(userData);

      expect(result.user.email).toBe(userData.email);
      expect(result.user.username).toBe(userData.username);
      expect(result.token).toBeDefined();
      expect(User.findOne).toHaveBeenCalledWith({
        $or: [{ email: userData.email }, { username: userData.username }],
      });
    });

    it('should throw error if user already exists', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      (User.findOne as jest.Mock).mockResolvedValueOnce({
        _id: '507f1f77bcf86cd799439011',
      });

      await expect(authService.register(userData)).rejects.toThrow(
        'User with this email or username already exists'
      );
    });
  });

  describe('login', () => {
    it('should login user with valid credentials', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockUser = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        username: 'testuser',
        email: 'test@example.com',
        password: hashedPassword,
        role: 'user',
        created_at: new Date(),
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          username: 'testuser',
          email: 'test@example.com',
          password: hashedPassword,
          role: 'user',
          created_at: new Date(),
        }),
      };

      (User.findOne as jest.Mock).mockResolvedValueOnce(mockUser);

      const result = await authService.login(loginData);

      expect(result.user.email).toBe(loginData.email);
      expect(result.token).toBeDefined();
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw error for invalid email', async () => {
      const loginData = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      (User.findOne as jest.Mock).mockResolvedValueOnce(null);

      await expect(authService.login(loginData)).rejects.toThrow(
        'Invalid email or password'
      );
    });

    it('should throw error for invalid password', async () => {
      const hashedPassword = await bcrypt.hash('correctpassword', 10);
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      const mockUser = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        username: 'testuser',
        email: 'test@example.com',
        password: hashedPassword,
        role: 'user',
        created_at: new Date(),
      };

      (User.findOne as jest.Mock).mockResolvedValueOnce(mockUser);

      await expect(authService.login(loginData)).rejects.toThrow(
        'Invalid email or password'
      );
    });
  });
});
