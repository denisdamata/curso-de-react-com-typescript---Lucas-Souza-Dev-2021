// CRUD completo

import { Api } from "../ApiConfig";
import { ApiException } from "../ApiException";

// INTERFACE transferida de `Dashboard.jsx` pra cá para que a Promise de retorno não seja do tipo vazio.
export interface IListItem {
  // Ao invés de apenas uma lista de strings, a nossa lista será de objetos, com um CHECK BOX além da string.
  id: number;
  value: string;
  isCompleted: boolean; // Renomeado para lidar com o backend.
}

const getAll = async (): Promise<IListItem[] | ApiException> => {
  // Vai retornar uma lista ou erro.
  try {
    const { data } = await Api().get("/tarefas");
    return data;
  } catch (error: any) {
    return new ApiException( // Uma classe.
      error.message || "Erro API GET ao consultar todas as tarefas"
    );
  }
};

const getById = async (id: number): Promise<IListItem | ApiException> => {
  try {
    const { data } = await Api().get(`/tarefas/${id}`);
    return data;
  } catch (error: any) {
    return new ApiException(
      error.message || "Erro API GET ao consultar uma tarefa"
    );
  }
};

const create = async (
  dataToCreate: Omit<IListItem, "id"> // Não precisa de ID pra criar tarefa, pois ele vai ser gerado.
): Promise<IListItem | ApiException> => {
  try {
    const { data } = await Api().post("/tarefas", dataToCreate);
    return data;
  } catch (error: any) {
    return new ApiException(
      error.message || "Erro API POST ao criar uma tarefa"
    );
  }
};

const updateById = async (
  id: string,
  dataToCreate: IListItem
): Promise<IListItem | ApiException> => {
  try {
    const { data } = await Api().put(`/tarefas/${id}`, dataToCreate);
    return data;
  } catch (error: any) {
    return new ApiException(
      error.message || "Erro API PUT ao criar uma tarefa"
    );
  }
};

const deleteById = async (id: string): Promise<undefined | ApiException> => {
  // Não retorna um `IListItem`.
  try {
    await Api().delete(`/tarefas/${id}`);
    return undefined;
  } catch (error: any) {
    return new ApiException(
      error.message || "Erro API DELETE ao apagar uma tarefa"
    );
  }
};

export const TarefasService = {
  getAll,
  getById,
  create,
  updateById,
  deleteById,
};
