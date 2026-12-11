import { pool } from "../db/pool.js";
import type { Event, SportFilter } from "../types/event.js";

const COLUMNS = `id, title, category, description, time, price, status`

export async function findAll(filter: SportFilter): Promise<Event[]> {
    const conditions = []
    const params = []
    
    if(filter.title){
        params.push(filter.title);
        conditions.push(`lower(title) = lower($${params.length})`);
    }
    if(filter.category){
        params.push(filter.category);
        conditions.push(`category = $${params.length}`);
    }
    if(filter.description){
        params.push(filter.description);
        conditions.push(`description = $${params.length}`);
    }
    if(filter.time){
        params.push(filter.time);
        conditions.push(`time = $${params.length}`);
    }
    if(filter.maxPrice){
        params.push(filter.maxPrice);
        conditions.push(`price <= $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
    const result = await pool.query(sql, params);
    
    return result.rows;
}

export async function findById(id: number): Promise<Event | null> {
    const result = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    return result.rows[0] ?? null
}

export async function insert(event: Omit<Event, "id">): Promise<Event> {
    const result = await pool.query(
            `INSERT INTO events (title, category, description, time, price, status)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING ${COLUMNS}`,
            [
                event.title, 
                event.category, 
                event.description, 
                event.time, 
                event.price, 
                event.status
            ]
        );

        return result.rows[0];
}

export async function remove(id: number): Promise<boolean> {
    const result = await pool.query("DELET FROM events WHERE id = $1" , [id]);
    return result.rowCount === 1;
}

export async function update(id: number, event: Omit<Event, "id">): Promise<Event> {
    const result = await pool.query(
        `UPDATE events
         SET title = $1, category = $2, description = $3, time = $4, price = $5
         WHERE id = $6
         RETURNING ${COLUMNS}`,
        [event.title, event.category, event.description, event.time, event.price]
    );

    return result.rows[0];
}