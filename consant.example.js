
export const BASE_URL = "https://your-supabase-url-here.supabase.co/";
export const LOGIN_URL = BASE_URL + "auth/v1/token?grant_type=password";
export const SIGNUP_URL = BASE_URL + "auth/v1/signup";
export const LOGOUT_URL = BASE_URL + "auth/v1/logout";
export const SUPABASE_API_KEY =
  "your-supabase-anon-public-key-here";
export const GET_ALL_COURSES = BASE_URL + "rest/v1/courses?select=*";
export const REFRESH_URL = BASE_URL + "auth/v1/token?grant_type=refresh_token";
export const STRIPE_PUBLISHABLE_KEY = "your-stripe-publishable-key-here";
