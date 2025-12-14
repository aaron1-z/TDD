import bcrypt from 'bcryptjs';
import { CreateUserDTO, LoginDTO, User } from '../models/User';
import { generateToken } from '../utils/jwt';
import { User } from '../models/UserModel';

export class AuthService {
  async register(userData: CreateUserDTO): Promise<{ user: Omit<User, 'password'>; token: string }> {
    const { username, email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'user',
    });

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const userObject = user.toObject();
    const { password: _, ...userWithoutPassword } = userObject;
    
    // Add id field for compatibility
    const userDTO = {
      ...userWithoutPassword,
      id: userObject._id.toString(),
      _id: userObject._id.toString(),
    } as Omit<User, 'password'>;

    return { user: userDTO, token };
  }

  async login(loginData: LoginDTO): Promise<{ user: Omit<User, 'password'>; token: string }> {
    const { email, password } = loginData;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Generate token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // Remove password from user object
    const userObject = user.toObject();
    const { password: _, ...userWithoutPassword } = userObject;
    
    // Add id field for compatibility
    const userDTO = {
      ...userWithoutPassword,
      id: userObject._id.toString(),
      _id: userObject._id.toString(),
    } as Omit<User, 'password'>;

    return { user: userDTO, token };
  }
}
