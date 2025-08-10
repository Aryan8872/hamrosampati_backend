import cors from "cors";
import express from "express";
import mongoSanitize from "express-mongo-sanitize";
import { rateLimit } from 'express-rate-limit';
import helmet from "helmet";

const securityMiddleware = (app) => {

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" }, // ✅ EXPLICITLY set to cross-origin
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "http://localhost:3000"],
        },
      },
    })
  );

  app.use(cors({
    origin: (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(','),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Handle preflight requests
  app.options('*', cors());

  // Rate limiting - must initialize the rateLimit first
  // const limiter = rateLimit({
  //   windowMs: 15 * 60 * 1000, // 15 minutes
  //   max: 300, // limit each IP to 100 requests per windowMs
  //   message: 'Too many requests from this IP, please try again later',
  //   standardHeaders: true, // Return rate limit info in headers
  //   legacyHeaders: false, // Disable the X-RateLimit-* headers
  // });
  // app.use(limiter);  // Apply the rate limiter middleware

  // Body parser
  app.use(express.json({ limit: '10kb' }));

  // Data sanitization against NoSQL query injection
  // app.use(mongoSanitize());
};

export default securityMiddleware;