export const mongoURI =process.env.MONGO_URI;

//   token related:

export const ACCESS_SECRET =
  process.env.ACCESS_SECRET || "expense-manager-dev-access-secret";
//10 minutes-- valid
export const ACCESS_TOKEN_EXP = process.env.ACCESS_TOKEN_EXP || "1d";
export const OPEN_AI_KEY = process.env.OPENAI_API_KEY;
