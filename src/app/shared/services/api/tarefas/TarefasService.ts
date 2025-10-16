// CRUD completo

import { Api } from "../ApiConfig";
import { ApiException } from "../ApiException";
import { AxiosInstance } from "axios";

// INTERFACE transferida de `Dashboard.jsx` pra cá para que a Promise de retorno não seja do tipo vazio.
export interface IListItem {
  // Ao invés de apenas uma lista de strings, a nossa lista será de objetos, com um CHECK BOX além da string.
  id: number;
  value: string;
  isCompleted: boolean; // Renomeado para lidar com o backend.
}

const apiCall = async <T>(
  method: "get" | "post" | "put" | "delete",
  url: string,
  data?: T | any
): Promise<T | ApiException> => {
  try {
    const api: AxiosInstance = Api();
    const response = await api[method](url, data);
    return response.data;
  } catch (error: any) {
    return new ApiException(
      error.message || `Erro API ${method.toUpperCase()} na operação`
    );
  }
};

const getAll = async (): Promise<IListItem[] | ApiException> => {
  return apiCall<IListItem[]>("get", "/tarefas");
};

const getById = async (id: number): Promise<IListItem | ApiException> => {
  return apiCall<IListItem>("get", `/tarefas/${id}`);
};

const create = async (
  dataToCreate: Omit<IListItem, "id"> // Não precisa de ID pra criar tarefa, pois ele vai ser gerado, contudo, devido a abstração, o retorno precisa ter um ID.
): Promise<IListItem | ApiException> => {
  return apiCall<IListItem>("post", "/tarefas", dataToCreate);
};

const updateById = async (
  id: string,
  dataToUpdate: IListItem
): Promise<IListItem | ApiException> => {
  return apiCall<IListItem>("put", `/tarefas/${id}`, dataToUpdate);
};

const deleteById = async (id: string): Promise<undefined | ApiException> => {
  // Não retorna um `IListItem`.
  return apiCall<undefined>("delete", `/tarefas/${id}`);
};

export const TarefasService = {
  getAll,
  getById,
  create,
  updateById,
  deleteById,
};
