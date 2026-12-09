const API_URL = "http://localhost:3006";
async function request(method, path, body) {
    const res = await fetch(`${API_URL}${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        throw new Error(`${method} ${path} -> ${res.status}: ${await res.text()}`);
    }
    const data = await res.json();
    return data;
}
export async function listSports() {
    return request("GET", "/events");
}
export async function creatSportS(input) {
    return request("POST", "/events", input);
}
export async function updateSportS(id, input) {
    return request("UPDATE", "/events/${id}, changes");
}
export async function getSports(id) {
    return request("GET", "/events/${id}");
}
