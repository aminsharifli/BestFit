import type { Event, CategoryType } from "../src/types/event.js";
import { listSports, updateSportS } from "./eventsApi.js";


const API_URL = "http://localhost:3006/events";

async function fetchEvents(): Promise<Event[]> {
    const res = await fetch(API_URL);
    const events: Event[] = await res.json();
    return events;
}

function formaPrice(price: number): string {
    return price === 0 ? "Free" : `${price.toFixed(2)} AZN`;
}

function formaSports(event: Event): string {
    return `${event.title} | ${event.category} | ${event.description} | Saat: ${event.time} | ${event.price.toFixed(2)} AZN`
}

function sportCategory(events: Event[], category: CategoryType): Event[] {
    return events.filter((event) => event.category === category);
}

const events = await fetchEvents();

console.log(`Best Fit Report - ${events.length}`);

for(const event of events){
    console.log(formaSports(event));
    
}

const CATEGORY: CategoryType[] = ["Fitness", "Yoga", "Cardio", "Combat", "Strength", "Dance", "Flexibility"]

for ( const category of CATEGORY){
    console.log(`${category}: ${sportCategory(events, category).length}`);
}