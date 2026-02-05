import express, { Application } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middlewares/error.middleware.js';
import healthRoute from "./routes/health.route.js";
import authRoute from "./routes/auth.route.js";
import protectedRoutes from "./routes/protected.route.js";
import refreshRoutes from "./routes/refresh.route.js";
import logoutRoute from "./routes/logout.route.js";


const app: Application = express();


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(errorHandler);


app.use('/api', healthRoute);
app.use("/api/auth", authRoute);
app.use('/api/protected', protectedRoutes);
app.use('/api/auth', refreshRoutes);
app.use('/api/auth', logoutRoute);



export default app;