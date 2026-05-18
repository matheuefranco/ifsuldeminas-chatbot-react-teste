import axios from "axios";

export const sendMessage = async (consulta: string) => {
  // WARNING: This call exposes the API key in the browser. 
  // For production, use a server-side proxy route.
  const response = await axios.post("https://apiflasknlp2026.onrender.com/api", { consulta }, {
    headers: {
        "Authorization": import.meta.env.VITE_AUTHORIZATION_KEY
    }
  });
  return response.data;
};
