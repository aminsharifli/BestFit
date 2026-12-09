import type { Request, Response, NextFunction } from "express";

export function errorHandler(err: {type?: string} ,req: Request ,res: Response ,next: NextFunction): void{
    if(err.type === "entity.parse.failed"){
        res.status(400).json({error: "Invalid JSON body"})
        return 
    }

    console.error(err);
    res.status(500).json({error: "Internal server error"});
    
}