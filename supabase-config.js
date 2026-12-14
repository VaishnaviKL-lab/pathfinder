
import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

// Replace these two values with your actual credentials
const SUPABASE_URL = "https://zrpfoegymrlhrcoqnhvv.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_qkyJJofW9sls4b7HHwpkFA_ReBpBYiB";

// Connect Pathfinder to Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
