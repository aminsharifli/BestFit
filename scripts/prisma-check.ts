import { prisma } from "./../src/lib/prisma.js";

const events = await prisma.event.findMany({
    where: { status: "PUBLISHED" },
    select: { id: true, title: true, status: true },
    orderBy: { id: "asc" }
});

console.log(`PUBLISHED: ${events.length}`);

for (const event of events) {
    console.log(`#${event.id} ${event.title} ${event.status}`);
}

await prisma.$disconnect();