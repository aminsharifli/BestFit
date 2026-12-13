import type { Request, Response, NextFunction } from "express";

const CATEGORIES = ["Fitness", "Yoga", "Cardio", "Combat", "Strength", "Dance", "Flexibility"]
const STATUSES = ["DRAFT", "PUBLISHED", "CANCELLED"]
export function validateEvent(req: Request, res: Response, next: NextFunction): void{
    const{title, category, description, time, price, status, coach} = req.body;
    const errors = []

    if(typeof title !== "string" || title.trim() === ""){
        errors.push("Title tələb olunur")
    }
    if(typeof description !=="string" || description.trim() === ""){
        errors.push("Description mütleqdir")
    }
    if(typeof time !=="string" || time.trim() === ""){
        errors.push("Time mütleqdir")
    }
    if(typeof price !=="number" || price < 0){
        errors.push("Price mütləqdir və rəqəm olmalıdır")
    }
    if(category !== undefined && !CATEGORIES.includes(category)){
        errors.push("Category uyğun deyil")
    }
    if(status !== undefined && !STATUSES.includes(status)){
        errors.push(`status mütləqdir`)
    }
    if(!Number.isInteger(coach) || coach < 1){
        errors.push(`Coach id mütləqdir`)
    }
    if(errors.length > 0){
        res.status(400).json({ error: "Validation failded" , details: errors})
        return;
    }
    next()
}