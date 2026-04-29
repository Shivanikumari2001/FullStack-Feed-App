const dotenv = require("dotenv");
dotenv.config();

const app = require('./src/app');
const connectDB = require("./src/db/db");
console.log("URI:", process.env.MONGO_URL);
connectDB().then(() => {
    console.log("DB Connected ✅");

    app.listen(3000, () => {
        console.log(`Server is running on port 3000`);
    });
});