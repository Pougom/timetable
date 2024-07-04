import { RateLimitInfo } from "express-rate-limit";

declare module "express-serve-static-core" {
  interface Request {
    rateLimit?: RateLimitInfo;
  }
}
