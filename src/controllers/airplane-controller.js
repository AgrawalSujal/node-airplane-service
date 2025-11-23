import { createAirplane } from "../services/airplane-service.js";

export async function createAirplaneController(req, res) {
  try {
    // const airplaneData = req.body({ modelNumber, capacity });
    const { modelNumber, capacity } = req.body;
    const airplane = await createAirplane({ modelNumber, capacity });
    res.status(201).json({
      success: true,
      message: "Airplane created successfully",
      data: airplane,
      error: {},
    });
  } catch (error) {
    console.log("Something went wrong in the airplane controller layer", error);
    return res.status(500).json({
      success: false,
      message: "Unable to create airplane",
      data: {},
      error: error,
    });
  }
}
