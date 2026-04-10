import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(username: string, pass: string): Promise<{
        message: string;
        userId: string;
    }>;
    login(username: string, pass: string): Promise<{
        access_token: string;
        userId: string;
        username: string;
    }>;
}
