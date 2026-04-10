import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(username: string, pass: string) {
    const existingUser = await this.prisma.usuario.findFirst({
      where: { user_name: username },
    });

    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(pass, salt);

    const newUser = await this.prisma.usuario.create({
      data: {
        user_name: username,
        user_password: hashedPassword,
      },
    });

    return {
      message: 'User created successfully',
      userId: newUser.user_id,
    };
  }

  async login(username: string, pass: string) {
    const user = await this.prisma.usuario.findFirst({
      where: { user_name: username },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(pass, user.user_password);
    
    if (!isMatch) {
        // Fallback for plain text passwords already in DB during dev
        if (pass === user.user_password) {
          // It matches plaintext, let's update it to hashed so it works next time natively
          const salt = await bcrypt.genSalt();
          const hashedPassword = await bcrypt.hash(pass, salt);
          await this.prisma.usuario.update({
            where: { user_id: user.user_id },
            data: { user_password: hashedPassword }
          });
        } else {
          throw new UnauthorizedException('Invalid credentials');
        }
    }

    const payload = { sub: user.user_id, username: user.user_name };
    return {
      access_token: await this.jwtService.signAsync(payload),
      userId: user.user_id,
      username: user.user_name,
    };
  }
}
