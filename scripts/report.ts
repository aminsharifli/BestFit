import type { Event } from "../src/types/event.js";

const API_URL = "http://localhost:3006/events";

async function fetchEvents(): Promise<Event[]> {
    const res = await fetch(API_URL);
    const events: Event[] = await res.json();
    return events;
}

function formaPrice(price: number): string {
    return price === 0 ? "Free" : `${price} AZN`;
}

function formaSports(event: Event): string {
    return `${event.title} | ${event.category} | ${event.description} | Saat: ${event.time} | ${event.price.toFixed(2)} AZN`
}

const events = await fetchEvents();

console.log(`Best Fit Report - ${events.length}`);

for(const event of events){
    console.log(formaSports(event));
    
}