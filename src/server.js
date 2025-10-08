// server.js

// Use 'import' instead of 'require'
import app from "./app.js"; // <-- Must include .js extension

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});