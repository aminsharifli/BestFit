import type { Request, Response } from "express";
import { pool } from "../db/pool.js"
import * as sportService from "../service/sportService.js"


export async function listSports(req: Request ,res: Response): Promise<void>{
        const sports = await sportService.listSports
}

export async function getSport(req: Request ,res: Response): Promise<void>{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        res.status(400).json({error: "Id must be a number"})
        return;
    }

    const sports = await sportService.getSport(id);

    if(sports === null){
        res.status(404).json({error: "Error not found"})
        return;
    }
    res.json(sports);
}

export async function sportCraete(req: Request ,res: Response): Promise<void>{
    const sport = await sportService.sportCraete(req.body);
    res.status(201).json(sport);
}

export async function sportUpdate(req: Request , res: Response): Promise<void>{
    const id = Number(req.params.id);
    
    if(Number.isNaN(id)){
        res.status(400).json({ error: "id must be a number"});
        return
    }

    const sport = await sportService.sportUpdate(id, req.body);

    if(sport === null){
        res.status(404).json({ error: "Event not found" });
        return
    }
}

export async function sportDelete(req: Request , res: Response): Promise<void>{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        res.status(400).json({error: "id reqem olmalidir"});
        return
    }

    const deleted = await sportService.sportDelete(id);

    if(!deleted){
        res.status(404).json({error: "Bele event yoxdur"})
        return
    }

    res.status(204).end();

}
