import type { Request, Response, NextFunction } from "express";

const CATEGORIES = ["Fitness", "Yoga", "Cardio", "Combat", "Strength", "Dance", "Flexibility"]
const STATUSES = ["DRAFT", "PUBLISHED", "CANCELLED"]
export function patchValidateEvents(req: Request,res: Response ,next: NextFunction): void{
    const{title, category, description, time, price, status, coach} = req.body;
    const errors = []

    if(Object.keys(req.body).length === 0){
    errors.push("Bos olmamalidir")
    }

    if(title !== undefined && (typeof title !== "string" || title.trim() === "")){
        errors.push("Title tələb olunur")
    }
    if(description !== undefined && (typeof description !=="string" || description.trim() === "")){
        errors.push("Description mütleqdir")
    }
    if(time !== undefined && (typeof time !=="string" || time.trim() === "")){
        errors.push("Time mütleqdir")
    }
    if(price !== undefined && (typeof price !=="number" || price < 0)){
        errors.push("Price mütləqdir və rəqəm olmalıdır")
    }
    if(category !== undefined && (category !== undefined && !CATEGORIES.includes(category))){
        errors.push("Category uyğun deyil")
    }
    if(status !== undefined && !STATUSES.includes(status)){
        errors.push(`Status mütləqdir`)
    }
    if(coach !== undefined && (!Number.isInteger(coach) || coach < 1)){
        errors.push(`Coach id mütləqdir`)
    }
    if(errors.length > 0){
        res.status(400).json({ error: "Validation failded" , details: errors})
        return 
    }
    next()
}