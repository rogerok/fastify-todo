export interface TodoModel {
  id: number;
  text: string;
  done: boolean;
}

export type TodosModel = TodoModel[];

export interface TodoPostRequestModel {
  text: string;
  done: boolean;
}

export interface TodoGetRequestModel {
  id: number;
}
