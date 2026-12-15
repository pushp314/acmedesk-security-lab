import express, { Request, Response } from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    service: "AcmeDesk API",
  });
});

app.listen(PORT, HOST, () => {
  console.log(`AcmeDesk API listening on http://${HOST}:${PORT}`);
});
