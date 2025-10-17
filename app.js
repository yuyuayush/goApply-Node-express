import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import swaggerUI from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";

import { PORT, CLIENT_URL } from "./config/.env.js";
import connectToDatabase from "./database/mongodb.js";


import errorMiddleware from "./middleswares/error.middleware.js";
import routes from "./routes/allRoutes.js";


const app = express();

// Middleware
app.use(
    cors({
        origin: CLIENT_URL,
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// =====================
// Swagger configuration
// =====================
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Library API",
            version: "1.0.0",
            description: "A simple Express Library API",
            contact: {
                name: "API Support",
                email: "support@example.com",
                url: "http://www.example.com/support",
            },
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: "Development Server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                User: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "652f49a81f4f3a001f7b3e9d" },
                        name: { type: "string", example: "John Doe" },
                        email: { type: "string", example: "johndoe@example.com" },
                    },
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ["./allRoutes.js/*.js", "./controllers/*.js"],
};

const swaggerSpecs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpecs));



// API Routes

app.use("/api",routes);



// Error Middleware
app.use(errorMiddleware);


// Start server
const startServer = async () => {
    try {
        await connectToDatabase();
        console.log("✅ Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`🚀 Server is running at: http://localhost:${PORT}`);
            console.log(`📘 Swagger Docs: http://localhost:${PORT}/api-docs`);
        });
    } catch (error) {
        console.error("❌ Failed to connect to database:", error.message);
        // eslint-disable-next-line no-undef
        process.exit(1);
    }
};

startServer();
