import bodyParser from 'body-parser';
import { RedisStore } from 'connect-redis';
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from 'express';
import session from 'express-session';
import passport from 'passport';
import path from "path";
import { Sequelize } from 'sequelize';
import { fileURLToPath } from 'url';
import securityMiddleware from './config/security.js';
import { globalErrorHandler } from './middleware/errorHandler.js';
import authRouter from './routes/authRoute.js';
import blogRouter from './routes/blogRoute.js';
import contactRoute from "./routes/contactRoute.js";
import routes from './routes/index.js';
import notificationRouter from './routes/notificationRoute.js';
import favroiteRoute from './routes/propertyFavoriteRoute.js';
import propertyRouter from './routes/propertyRoute.js';
import tourRouter from './routes/tourRequestRoute.js';
import userRoute from './routes/userRoute.js';
import { deletePropertySchedule } from './schedular/deletePropertySchedular.js';
import seedDatabase from './seedDatabase.js';
import jwtStrategy from './startegies/jwtStartegy.js';
import redisClient from './utils/cache/redisClient.js';

dotenv.config()


const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false, // Disable logging for cleaner output
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

securityMiddleware(app);

app.use(session(
    {
        secret: 'aryan the dev',
        saveUninitialized: false,
        store: new RedisStore({ client: redisClient }),
        resave: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24,// 1 day
            secure: false,
            httpOnly: true
        }
    }
))
app.use(cookieParser());
passport.use(jwtStrategy);
app.use(passport.initialize())
app.use(passport.session())


deletePropertySchedule()


console.log("password", process.env.DB_PASSWORD)
// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



// Test database connection
sequelize.authenticate()
    .then(async () => {
        console.log('Database connected successfully.');
        await seedDatabase();
    })
    .catch(err => console.error('Database connection error:', err));

// Routes
// Serve /uploads statically for both Docker and local
const uploadsPath = process.env.NODE_ENV === 'production'
    ? '/app/uploads'
    : path.join(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsPath));
app.use('/api/v1', [routes, propertyRouter,]);
app.use('/api/auth', [authRouter,userRoute]);
app.use("/api/tour", tourRouter)
app.use("/api/blog", blogRouter)
app.use("/api/favorite", favroiteRoute)
app.use("/api/notification", notificationRouter)
app.use("/api", contactRoute)

app.use(globalErrorHandler)

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});