import { z } from 'zod';

export const ResponseStatus = z.enum(['ok', 'error']);

export const ErrorResponseSchema = z.object({
  status: z.literal(ResponseStatus.enum.error),
  msg: z.string(),
});

export const SuccessResponseSchema = z.object({
  status: z.literal(ResponseStatus.enum.ok),
});

export type SuccesResponseModel = z.infer<typeof SuccessResponseSchema>;
