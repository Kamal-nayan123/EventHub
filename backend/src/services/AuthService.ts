import { UserRepository } from '../repositories/UserRepository';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userRepository = new UserRepository();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_local_dev';

export class AuthService {
  public async register(data: any) {
    const existingUser = userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const newUser = userRepository.create({
      name: data.name,
      email: data.email,
      passwordHash,
      role: data.role || 'Participant'
    });

    const token = jwt.sign({ userId: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '1d' });

    const { passwordHash: _hash, ...userResponse } = newUser;
    return { user: userResponse, token };
  }

  public async login(data: any) {
    const user = userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(data.password, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    const { passwordHash: _hash, ...userResponse } = user;
    return { user: userResponse, token };
  }
}
