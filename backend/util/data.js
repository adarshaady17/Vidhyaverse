// utils/data.js
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

let supabase;

const connectDB = async () => {
  try {
    supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE);
    console.log("✅ Supabase client initialized successfully");
    return supabase;
  } catch (error) {
    console.error("❌ Supabase connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
export { supabase };
