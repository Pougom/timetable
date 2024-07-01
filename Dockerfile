FROM node:20.14-bookworm-slim AS base

# SET work dir in container
WORKDIR /app

#
# Stage 1: Build Applications
#
FROM base AS build

# copy packages files (root)
COPY package.json package-lock.json ./
## copy package (backend)
COPY backend/package.json ./backend/
## copy package (frontend)
COPY frontend/package.json ./frontend/

# Install packages
RUN npm ci
# Install typescript
RUN npm install --save-dev typescript --workspace=frontend
# TypeScript type definitions (for React)
RUN npm install --save-dev @types/react @types/react-dom --workspace=frontend

# COPY APP (without .dockerignore)
COPY . .

# Build the app
RUN npm run build

#
# Stage 2: Production Image
#
FROM base AS production

# copy packages files
COPY --from=build /app/backend/package.json .
COPY --from=build /app/package-lock.json .

# install packages
RUN npm ci --only=production

# COPY Transpiled APP
COPY --from=build /app/backend/dist .
COPY --from=build /app/frontend/dist ./public

# COPY SQL Files
COPY --from=build /app/backend/db ./db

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

