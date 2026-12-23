# Notes app: HTML frontend + Express backend + DynamoDB

## Setup
1. Configure AWS credentials (`aws configure`, or env vars in `backend/.env`; copy `.env.example`).
2. Install and create the table:
   ```
   cd backend
   npm install
   npm run create-table
   ```
3. Run: `npm start`, then open http://localhost:3000

The backend serves the frontend and exposes `GET/POST /api/notes` and `DELETE /api/notes/:id`.
The IAM identity needs `dynamodb:Scan`, `PutItem`, `DeleteItem` (and `CreateTable` for the setup script).
