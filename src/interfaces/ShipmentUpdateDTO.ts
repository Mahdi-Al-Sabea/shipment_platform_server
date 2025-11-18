
import { object, string, number, date, InferType } from 'yup';

let ShipmentUpdateSchema = object({
  waybill: string().optional(),
  customerName: string().optional(),
  customerPhone: string().optional(),
  customerAddress: string().optional(),
  destinationLatitude: number().optional(),
  destinationLongitude: number().optional(),
    // userId will be taken from the authenticated user context

});


type ShipmentUpdateDTO = InferType<typeof ShipmentUpdateSchema>;

export { ShipmentUpdateDTO, ShipmentUpdateSchema };