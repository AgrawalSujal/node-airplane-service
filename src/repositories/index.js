import AirplaneRepository from "./airplane-repository.js";
import db from "../models/index.js";

const { Airplane } = db;

const repositories = {
  AirplaneRepository: new AirplaneRepository(Airplane),
};

export default repositories;
