import { SportWithCoach } from './../types/event.js';
import { pool } from "../db/pool.js";
import type { CategoryType, Event, SportFilter, SportStatus } from "../types/event.js";

const COLUMNS = `id, title, category, description, time, price, status, coach`

interface SportRow {
    id: number;
    title: string;
    category: CategoryType | null;
    description: string;
    time: Date;
    price: number;
    status: SportStatus;
    coach: number;
}

function toSport(row: SportRow): Event {
    return {
        id: row.id,
        title: row.title,
        category: row.category,
        description: row.description,
        time: row.time.toISOString(),
        price: row.price,
        status: row.status,
        coach: row.coach
    };
}

interface SportWithCoachRow extends SportRow {
    coach_name: string
}

function toSportWithCoach( row: SportWithCoachRow ): SportWithCoach {
    return {
        ...toSport(row),
        trainer: { id: row.coach, name: row.coach_name }
    };
}

const SELECT_WITH_COACH = `
    SELECT e.id, e.title, e.category, e.description, e.time, e.price, e.status, e.coach, u.name AS coach_name
    FROM events e
    INNER JOIN users u ON u.id = e.coach
`;

export async function findAll(filter: SportFilter): Promise<SportWithCoach[]> {
    const conditions = []
    const params = []
    
    if(filter.title){
        params.push(filter.title);
        conditions.push(`lower(e.title) = lower($${params.length})`);
    }
    if(filter.category){
        params.push(filter.category);
        conditions.push(`e.category = $${params.length}`);
    }
    if(filter.description){
        params.push(filter.description);
        conditions.push(`e.description = $${params.length}`);
    }
    if(filter.time){
        params.push(filter.time);
        conditions.push(`e.time = $${params.length}`);
    }
    if(filter.maxPrice){
        params.push(filter.maxPrice);
        conditions.push(`e.price <= $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
    const result = await pool.query<SportWithCoachRow>(sql, params);
    
    return result.rows.map(toSportWithCoach);
}

export async function findById(id: number): Promise<Event | null> {
    const result = await pool.query<SportRow>(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
    
    const row = result.rows[0]

    if(row === undefined){
        return null
    }{
        return toSport(row);
    }
}

export async function findByIdWithCoach(id: number): Promise<SportWithCoach | null> {
    const result = await pool.query<SportWithCoachRow>(`${SELECT_WITH_COACH} WHERE e.id = $1`, [id]);
    const row = result.rows[0]

    if(row === undefined){
        return null
    }{
        return toSportWithCoach(row);
    }
}

export async function insert(event: Omit<Event, "id">): Promise<Event> {
    const result = await pool.query(
            `INSERT INTO events (title, category, description, time, price, status, coach)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING ${COLUMNS}`,
            [
                event.title, 
                event.category, 
                event.description, 
                event.time, 
                event.price, 
                event.status,
                event.coach
            ]
        );

        return toSport(result.rows[0]);
}

export async function remove(id: number): Promise<boolean> {
    const result = await pool.query("DELET FROM events WHERE id = $1" , [id]);
    return result.rowCount === 1;
}

export async function update(id: number, event: Omit<Event, "id">): Promise<Event> {
    const result = await pool.query(
        `UPDATE events
         SET title = $1, category = $2, description = $3, time = $4, price = $5, status = $6, coach = $7 
         WHERE id = $8
         RETURNING ${COLUMNS}`,
        [event.title, event.category, event.description, event.time, event.price, event.status, event.coach]
    );

    return toSport(result.rows[0]);
}