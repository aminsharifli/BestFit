import { listSports, updateSportS } from "./eventsApi.js"
import { Repository } from "./respository.js"

const ID = Number(process.argv[2] ?? 7);
const repo = new Repository(await listSports());
const sport = repo.findById(ID);
if(sport === null){
    console.log(`Event ${ID} not found`);
}else if(sport.status === "PUBLISHED"){
    console.log(`#${sport.id} ${sport.title} is already published`);
}else{
    const updated = await updateSportS(ID, { status: "PUBLISHED" });
    console.log(`#${updated.id} ${updated.title}: ${sport.status} -> ${updated.status}`);
    
}