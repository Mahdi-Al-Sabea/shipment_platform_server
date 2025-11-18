import { object, string, number, date, InferType } from 'yup';

let logInPayloadSchema = object({
  email: string().email().required(),
  password: string().min(8).required(),

});


type LogInPayload = InferType<typeof logInPayloadSchema>;

export { LogInPayload, logInPayloadSchema };