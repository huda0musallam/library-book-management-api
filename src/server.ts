import app from "./app.js";

const PORT: number = Number(process.env.PORT) || 3000;

// Express 5 passes startup errors (e.g. port already in use) to this callback.
app.listen(PORT, (error?: Error) => {
  if (error) {
    console.error(`Failed to start server on port ${PORT}:`, error.message);
    process.exit(1);
  }
  console.log(`Server running at http://localhost:${PORT}`);
});
