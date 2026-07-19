import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";
 
export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url(),
    OPEN_AI_API_KEY: z.string().min(1).optional(),
  },

   experimental__runtimeEnv:process.env,
   emptyStringAsUndefined: true

})