FROM node:20.14-bookworm-slim AS base

# SET work dir in container
WORKDIR /app

#
# Stage 1: Build Frontend
#
FROM base AS BUILD_FRONTEND

# copy packages files
COPY frontend/package.json .
COPY frontend/package-lock.json .

# install packages
RUN npm ci --only=production && npm install typescript -g

# TypesScript type definitions
RUN npm i --save-dev @types/react && npm i --save-dev @types/react-dom

# COPY APP (without .dockerignore)
COPY frontend/. .

# Build the app
RUN npm run build

#
# Stage 2: Build Backend
#
FROM base AS BUILD_BACKEND

# copy packages files
COPY backend/package.json .
COPY backend/package-lock.json .

# install packages
RUN npm ci --only=production && npm install typescript -g

# TypesScript type definitions
RUN npm i --save-dev @types/react && npm i --save-dev @types/react-dom

# COPY APP (without .dockerignore)
COPY backend/. .

# Build the app
RUN npm run build

#
# Stage 3: Production Image
#
FROM base AS PRODUCTION_IMAGE

# copy packages files
COPY --from=BUILD_BACKEND /app/package.json .
COPY --from=BUILD_BACKEND /app/package-lock.json .

# install packages
RUN npm ci --only=production

# COPY Transpiled APP
COPY --from=BUILD_BACKEND /app/dist .
COPY --from=BUILD_FRONTEND /app/dist ./public

# COPY SQL Files
COPY --from=BUILD_BACKEND /app/db ./db

#
# Environment Variables
#
ENV NODE_ENV=production
ENV PORT=80
## BACKEND
ENV SESSION_SECRET=changeme
### SMTP Server (for Reset Password)
ENV SMTP_HOST=smtp.gmail.de
ENV SNMP_MAIL=mail@domain.de
ENV SMTP_PORT=587
ENV SMTP_USER=user
ENV SMTP_PASS=password
### App-DB
ENV DB_APP_HOST=localhost
ENV DB_APP_PORT=5432
ENV DB_APP_NAME=postgres
ENV DB_APP_USER=postgres
ENV DB_APP_PASS=changeme
### Splan-DB
ENV DB_SPLAN_HOST=localhost
ENV DB_SPLAN_PORT=5432
ENV DB_SPLAN_NAME=splan
ENV DB_SPLAN_USER=sa
ENV DB_SPLAN_PASS=changeme

# RUN the App
EXPOSE 80
CMD ["node", "server.js"]

