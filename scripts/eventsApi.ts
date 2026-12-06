import type {creatSport, updateSport, Event} from '../src/types/event.js'

const API_URL = "http://localhost:3006"

async function request<T>(method: string, path: string, body?: object ): Promise<T> {
    const res = await fetch(`${API_URL}${path}`,{
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if(!res.ok){
        throw new Error(`${method} ${path} -> ${res.status}: ${await res.text()}`)
    }

    const data: T = await res.json()
    return data;
}

export async function listSports(): Promise<Event[]> {
    return request<Event[]>("GET", "/events");
}

export async function creatSportS(input: creatSport): Promise<Event> {
    return request<Event>("POST", "/events", input);
}

export async function updateSportS(id: number, input: updateSport): Promise<Event> {
    return request<Event>("UPDATE", "/events/${id}, changes")
}

export async function getSports(id: number): Promise<Event> {
    return request<Event>("GET", "/events/${id}")
}