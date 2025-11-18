import { object, string, number, date, InferType } from 'yup';

let SignUpPayloadSchema = object({
  email: string().email().required(),
  password: string().min(8).required(),

});


type SignUpPayload = InferType<typeof SignUpPayloadSchema>;

export { SignUpPayload, SignUpPayloadSchema };