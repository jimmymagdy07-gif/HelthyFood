import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export interface JwtPayload {
  sub: string;
  role: string;
  iat?: number;
  exp?: number;
}

export const signAccessToken = (userId: string, role: string): string =>
  jwt.sign({ sub: userId, role }, JWT_SECRET, { expiresIn: '15m' });

export const signRefreshToken = (userId: string, role: string): string =>
  jwt.sign({ sub: userId, role }, JWT_REFRESH_SECRET, { expiresIn: '30d' });

export const verifyAccessToken = (token: string): JwtPayload =>
  jwt.verify(token, JWT_SECRET) as JwtPayload;

export const verifyRefreshToken = (token: string): JwtPayload =>
  jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
