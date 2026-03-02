import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const getUsers = async () => {
  const res = await axios.get(`${API_URL}/users`);
  return res.data;
};

// TEMP prototype stub (no backend call yet)
export const addUser = async (user) => {
  console.log("Mock add user:", user);
  return { id: Date.now(), ...user };
};