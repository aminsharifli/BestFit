import { events } from "../data/events.js";
import { pool } from "../db/pool.js"

const COLUMNS = `id, title, category, description, time, price`

export async function getEvents(req,res){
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

export async function getIdEvents(req,res){
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        return res.status(400).json({error: "Id must be a number"})
    }

    const result = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    const event = result.rows[0];

    if(!event){
        return res.status(404).json({error: "Error not found"})
    }
    res.json(event);
}

export async function postEvents(req,res){
    const {title, category, description, time, price} = req.body
    
    const result = await pool.query(
        `INSERT INTO events (title, category, description, time, price)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${COLUMNS}`
        [title, category, description, time, price]
    );
    res.status(201).json(result.rows[0]);
}

export async function patchEvents(req, res){
    const id = Number(req.params.id);
    
    if(Number.isNaN(id)){
        return res.status(400).json({ error: "id must be a number"});
    }

    const found = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    const old = found.rows[0];

    if(!old){
        return res.status(404).json({ error: "Event not found" });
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

export async function deletEvents(req, res){
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        return res.status(400).json({error: "id reqem olmalidir"});
    }

    const result = await pool.query("DELET FROM events WHERE id = $1" , [id]);

    if(index === -1){
        return res.status(404).json({error: "Bele event yoxdur"})
    }

    res.status(204).end();
}
