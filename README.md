## Programming Language Used
- **Typescript**

## Node Version
- **v22.15.0**

## Stack Used

- **Monorepo** managed with npm workspaces
- **Backend:** NestJS (located in the `api/` folder)
- **Frontend:** React with Vite (located in the `web/` folder)

## Getting Started

Follow these steps to set up and run the project locally:


1. **Copy environment files**
   ```sh
   cp api/.env.example api/.env
   cp web/.env.example web/.env
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Run database migrations**
   ```sh
   npm run db:migrate
   ```

4. **Seed the database**
   ```sh
   npm run db:seed
   ```

5. **Start the development servers (API & Web in parallel)**
   ```sh
   npm run dev
   ```

----