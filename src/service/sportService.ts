import * as sportRepositories from "../repositories/sportRepositories.js"
import type { creatSport, Event, SportFilter, SportWithCoach, updateSport } from "../types/event.js"

export async function listSports(filters: SportFilter): Promise<SportWithCoach[]> {
    return sportRepositories.findAll(filters);
}

export async function getSport(id: number): Promise< Event | null > {
    return sportRepositories.findById(id);
}

export async function sportCraete(input: creatSport): Promise<Event> {
    return sportRepositories.insert({
        ...input,
        category: input.category ?? null,
        status: input.status ?? "PUBLISHED"
    });
}

export async function sportUpdate(id: number, changes: updateSport): Promise<Event | null> {
    const old = await sportRepositories.findById(id);

    if( old === null ){
        return null;
    }

    const sportUpdate: Event = {...old, ...changes};
    return sportRepositories.update(id, sportUpdate);
}

export async function sportDelete(id: number): Promise<boolean> {
    return sportRepositories.remove(id);
}