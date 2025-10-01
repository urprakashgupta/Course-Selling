import express from "express";
import dotenv from 'dotenv';
import connectDB from "./db/index.js";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// Routes
app.use('/api', routes);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Server is running!' });
});

connectDB().then(() => {
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on PORT ${process.env.PORT || 5000}`);
    })
}).catch((err) => {
    console.log("Server running failed", err);
})
