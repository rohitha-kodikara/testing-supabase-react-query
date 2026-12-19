import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://zgcmtkljhmjdapxmgwiu.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpnY210a2xqaG1qZGFweG1nd2l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyODIxMDMsImV4cCI6MjExMjg1ODEwM30.7l_hg4hoI9ibSfE0U7Od6ImBLh5wnippd6PPaMCdKFc";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
