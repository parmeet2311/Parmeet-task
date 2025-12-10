import api from "./axios";

export const fetchCharacters = (params) => {
  return api.get("/character", { params });
};

export const fetchCharacterById = (id) => {
  return api.get(`/character/${id}`);
};

export const fetchLocations = (params) => {
  return api.get("/location", { params });
};

export const fetchEpisodes = (params) => {
  return api.get("/episode", { params });
};



