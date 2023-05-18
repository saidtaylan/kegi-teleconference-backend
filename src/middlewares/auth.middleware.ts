import { HttpException, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import jwt from "jsonwebtoken"

@Injectable()
export class JWTMiddleware implements NestMiddleware {
    use(req: Request & { user: {} }, res: Response, next: NextFunction) {
        const authHeader = req.get("authorization")
        if (authHeader) {
            const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null
            if (token) {
                return jwt.verify(token, process.env.JWT_SECRET, async (err: any, user: any) => {
                    if (err) {
                        if (err.name === 'TokenExpiredError') {
                            throw new HttpException('TokenExpired', 401)
                        }
                        throw new HttpException("invalid token", 401)

                    }
                    req.user = user
                    next()
                })
            }
            throw new HttpException('Invalid token', 401)
        }
        throw new HttpException('authorization header is not exist', 400)
    }
}

@Injectable()
export class OptionalJWTMiddleware implements NestMiddleware {
    use(req: Request & { user: {} }, res: Response, next: NextFunction) {
        const authHeader = req.get("authorization")
        if (authHeader) {
            const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null
            if (token) {
                return jwt.verify(token, process.env.JWT_SECRET, async (err: any, user: any) => {
                    if (err) {
                        if (err.name === 'TokenExpiredError') {
                            throw new HttpException('TokenExpired', 401)
                        }
                        throw new HttpException("invalid token", 401)

                    }
                    req.user = user
                    next()
                })
            }
            next()
        }
        next()
    }
}