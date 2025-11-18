

interface ShipmentResponseDTO {
    id: number;
    waybill: string;
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    destinationLatitude: number;
    destinationLongitude: number;
}


export { ShipmentResponseDTO };