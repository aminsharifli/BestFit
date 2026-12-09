export function errorHandler(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        res.status(400).json({ error: "Invalid JSON body" });
        return;
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
}
