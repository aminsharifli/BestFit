import type { Request, Response } from "express";

import { events } from "../data/events.js";
import { pool } from "../db/pool.js"

const COLUMNS = `id, title, category, description, time, price`

export async function getEvents(req: Request ,res: Response): Promise<void>{
        const {title, category, description, time, maxPrice} = req.query;
        const conditions = []
        const params = []
    
        if(title){
            params.push(title);
            conditions.push(`lower(title) = lower($${params.length})`);
        }
        if(category){
            params.push(category);
            conditions.push(`category = $${params.length}`);
        }
        if(description){
            params.push(description);
            conditions.push(`description = $${params.length}`);
        }
        if(time){
            params.push(time);
            conditions.push(`time = $${params.length}`);
        }
        if(maxPrice){
            params.push(maxPrice);
            conditions.push(`price <= $${params.length}`);
        }

        const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
        const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
        const result = await pool.query(sql, params);
        res.json(result.rows);
}

export async function getIdEvents(req: Request ,res: Response): Promise<void>{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        res.status(400).json({error: "Id must be a number"})
        return;
    }

    const result = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    const event = result.rows[0];

    if(!event){
        res.status(404).json({error: "Error not found"})
        return;
    }
    res.json(event);
}

export async function postEvents(req: Request ,res: Response): Promise<void>{
    const {title, category, description, time, price} = req.body
    
    const result = await pool.query(
        `INSERT INTO events (title, category, description, time, price)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${COLUMNS}`,
        [title, category, description, time, price]
    );
    res.status(201).json(result.rows[0]);
}

export async function patchEvents(req: Request , res: Response): Promise<void>{
    const id = Number(req.params.id);
    
    if(Number.isNaN(id)){
        res.status(400).json({ error: "id must be a number"});
        return
    }

    const found = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    const old = found.rows[0];

    if(!old){
        res.status(404).json({ error: "Event not found" });
        return
    }

    const event = { ...old, ...req.body};

    const result = await pool.query(
        `UPDATE events
         SET title = $1, category = $2, description = $3, time = $4, price = $5
         WHERE id = $6
         RETURNING ${COLUMNS}`,
        [event.title, event.category, event.description, event.time, event.price]
    );

    res.json(result.rows[0]);
}

export async function deletEvents(req: Request , res: Response): Promise<void>{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        res.status(400).json({error: "id reqem olmalidir"});
        return
    }

    const result = await pool.query("DELET FROM events WHERE id = $1" , [id]);

    if(result.rowCount === 0){
        res.status(404).json({error: "Bele event yoxdur"})
        return
    }

    res.status(204).end();
}
