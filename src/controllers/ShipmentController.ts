import sendError from "../helpers/sendError";
import sendResponse from "../helpers/sendResponse";
import { Request, Response } from "express";
import db from "../models/index";
import { ShipmentUpdateDTO } from "../interfaces/ShipmentUpdateDTO";
import * as yup from "yup";
import { ShipmentCreateDTO } from "../interfaces/ShipmentCreateDTO";
import { ShipmentResponseDTO } from "../interfaces/ShipmentResponseDTO";
import { ShipmentCreateSchema } from "../interfaces/ShipmentCreateDTO";
import { ShipmentUpdateSchema } from "../interfaces/ShipmentUpdateDTO";

const getUser = async (req: Request, res: Response) => {
  return sendResponse(res, 200, "User is authenticated", { user: req.user });
};

const getShipment = async (req: Request, res: Response) => {
  console.log("Get shipment called");
  try {
    const shipmentId = req.params.id;
    const shipment: ShipmentResponseDTO | null = await db.Shipment.findOne({
      where: { id: shipmentId, userId: req.user.id },
    });
    if (!shipment) {
      return sendError(res, 404, "Shipment not found", {});
    }
    return sendResponse(res, 200, "Shipment fetched successfully", {
      shipment,
    });
  } catch (error) {
    return sendError(res, 500, "Internal server error", {});
  }
};

const createShipment = async (req: Request, res: Response) => {
  try {
    const payload: ShipmentCreateDTO = req.body;
    await ShipmentCreateSchema.validate(payload, { abortEarly: false });

    const shipment = await db.Shipment.create({
      waybill: Math.random().toString(36).substring(2, 10).toUpperCase(),
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      customerAddress: payload.customerAddress,
      destinationLatitude: payload.destinationLatitude,
      destinationLongitude: payload.destinationLongitude,
      userId: req.user.id,
    });
    return sendResponse(res, 201, "Shipment created successfully", {
      shipment,
    });
  } catch (e: any) {
    if (e instanceof yup.ValidationError) {
      return sendError(res, 400, "Validation error", e.errors);
    }
    return sendError(res, 500, "Server error", e.message);
  }
};

const updateShipment = async (req: Request, res: Response) => {
  try {
    console.log("Update shipment called");
    const shipmentId = req.params.id;
    const payload: ShipmentUpdateDTO = req.body;
    await ShipmentUpdateSchema.validate(payload, { abortEarly: false });

    const shipment = await db.Shipment.findOne({
      where: { id: shipmentId, userId: req.user.id },
    });
    if (!shipment) {
      return sendError(res, 404, "Shipment not found", {});
    }
    const updatedShipment: ShipmentResponseDTO = await shipment.update(payload); // we can not use dto here as sequelize will return only the needed attributes , but to have e
    return sendResponse(res, 200, "Shipment updated successfully", {
      updatedShipment,
    });
  } catch (e: any) {
    if (e instanceof yup.ValidationError) {
      return sendError(res, 400, "Validation error", e.errors);
    }
    return sendError(res, 500, "Server error", e.message);
  }
};

const deleteShipment = async (req: Request, res: Response) => {
  try {
    const shipmentId = req.params.id;
    const shipment = await db.Shipment.findOne({
      where: { id: shipmentId, userId: req.user.id },
    });
    if (!shipment) {
      return sendError(res, 404, "Shipment not found", {});
    }
    await shipment.destroy();
    return sendResponse(res, 200, "Shipment deleted successfully", {});
  } catch (error) {
    return sendError(res, 500, "Internal server error", {});
  }
};

const getAllShipments = async (req: Request, res: Response) => {
  try {
    const shipments: ShipmentResponseDTO[] | null = await db.Shipment.findAll({
      where: { userId: req.user.id },
    });
    if (shipments.length === 0) {
      return sendError(res, 404, "No shipments found", {});
    }
    return sendResponse(res, 200, "Shipments fetched successfully", {
      shipments,
    });
  } catch (error) {
    return sendError(res, 500, "Internal server error", {});
  }
};

export default {
  getUser,
  getShipment,
  createShipment,
  updateShipment,
  deleteShipment,
  getAllShipments,
};
