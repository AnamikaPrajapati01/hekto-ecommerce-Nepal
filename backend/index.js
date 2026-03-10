import mongoose from "mongoose"
import { mongodb_url, port } from "./config/config.js"
import app from "./app.js"

console.log("Attempting to connect to MongoDB...");
mongoose.connect(`${mongodb_url}`).then(() => {
    console.log("Db Connected!")
    app.listen(port, () => {
        console.log(`server is running at port ${port}`)
    })
}).catch((err) => {
    console.error("Db Connection Error:", err);
});



