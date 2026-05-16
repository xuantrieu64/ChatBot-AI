import app from "./app.js";
import { connectionToDatabase } from "./database/connection.js";

const PORT = process.env.PORT || 5000;

connectionToDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT} and connected database`);
    });
}).catch((error) => {
    console.error("Error starting server:", error);
});