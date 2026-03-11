import { z } from 'zod';

export const GetTodosParamsSchema = z.object({
  id: z.string(),
});

export const CreateTodoRequestSchema = z.object({
  title: z.string(),
  completed: z.boolean(),
});

export const GetTodoResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
});

export const GetTodosResponseSchema = z.array(GetTodoResponseSchema);

export type GetTodoResponseModel = z.infer<typeof GetTodoResponseSchema>;
export type GetTodosResponseModel = z.infer<typeof GetTodosResponseSchema>;
export type CreateTodoRequestModel = z.infer<typeof CreateTodoRequestSchema>;
