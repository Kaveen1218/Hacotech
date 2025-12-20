export const API_BASE = import.meta.env.MODE === "development" 
  ? "http://localhost:5050" 
  : "";

export default API_BASE;