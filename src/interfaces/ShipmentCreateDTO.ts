

import { object, string, number, date, InferType } from 'yup';

let ShipmentCreateSchema = object({
  waybill: string().required(),
  customerName: string().required(),
  customerPhone: string().required(),
  customerAddress: string().required(),
  destinationLatitude: number().required(),
  destinationLongitude: number().required(),
    // userId will be taken from the authenticated user context

});


type ShipmentCreateDTO = InferType<typeof ShipmentCreateSchema>;

export { ShipmentCreateDTO, ShipmentCreateSchema };