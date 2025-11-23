import { StatusCodes } from "http-status-codes";

export const infoController = (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: "Info endpoint is working",
    error: {},
    data: {},
  });
};
