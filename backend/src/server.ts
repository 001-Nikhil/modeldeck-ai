import "dotenv/config";
import express from "express";
import helmet from "helmet";


const app = express();

app.use(helmet());
app.use(express.json({limit: "1mb"}));


app.get("/health", (_req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "modeldeck-api",
    })
})

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})