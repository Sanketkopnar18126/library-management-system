import { Request, Response, NextFunction } from "express";
import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";

export const validateDto = (dto: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const dtoInstance = plainToInstance(dto, req.body, { enableImplicitConversion: true });
    const errors = await validate(dtoInstance);
    
    if (errors.length > 0) {
      const messages = errors.map(error => 
        Object.values(error.constraints || {}).join(', ')
      ).join('; ');
      return res.status(400).json({ message: messages });
    }
    
    req.body = dtoInstance;
    next();
  };
};