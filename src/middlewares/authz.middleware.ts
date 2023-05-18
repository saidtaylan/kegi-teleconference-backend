import { CanActivate, ExecutionContext, Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction } from "express";
import { ERole } from "src/enums/roles.enum";

@Injectable()
export class RolesMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        return 
     }
}