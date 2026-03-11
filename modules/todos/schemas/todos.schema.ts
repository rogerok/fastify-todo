import { z } from 'zod';

export const TodoSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
});

export const TodoParamsSchema = TodoSchema.pick({ id: true });
export const CreateTodoRequestSchema = TodoSchema.omit({ id: true });
export const UpdateTodoRequestSchema = TodoSchema.omit({ id: true });

export const TodoResponseSchema = TodoSchema;
export const TodosResponseSchema = z.array(TodoSchema);

export type TodoResponseModel = z.infer<typeof TodoResponseSchema>;
export type CreateTodoRequestModel = z.infer<typeof CreateTodoRequestSchema>;
export type TodoModel = z.infer<typeof TodoSchema>;
