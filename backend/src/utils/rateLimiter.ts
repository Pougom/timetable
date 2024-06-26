/// <reference path="../types/express-rate-limit.d.ts" />
import rateLimit, { Options } from "express-rate-limit";

const defaultOptions: Partial<Options> = {
  max: Number(process.env.RATE_LIMIT_MAX) || 100,
  handler: function (request, response, _next, options) {
    if (request.rateLimit && request.rateLimit.used === request.rateLimit.limit + 1) {
      console.log(`Rate limit exceeded with ${request.rateLimit.used} Requests for IP: ${request.ip}`);
    }
    response.status(options.statusCode).send(options.message);
  },
};

const apiLimiter = rateLimit(defaultOptions);

const serviceStatusLimiter = rateLimit({ ...defaultOptions, limit: 10 });

export { serviceStatusLimiter };
export default apiLimiter;
