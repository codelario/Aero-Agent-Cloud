import dotenv from "dotenv";

dotenv.config();

const required = ["PORT"] as const;
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const config = {
  port: Number(process.env.PORT),
  openaiApiKey: process.env.OPENAI_API_KEY ?? ""
};
