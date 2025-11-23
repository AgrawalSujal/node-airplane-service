import repositories from "../repositories/index.js";

export async function createAirplane(data) {
  try {
    const airplane = await repositories.AirplaneRepository.create(data);
    return airplane;
  } catch (error) {
    console.log("Something went wrong in the airplane service layer");
    throw error;
  }
}
