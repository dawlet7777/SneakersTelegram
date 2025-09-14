import { $authHost } from "../api"
import { type SneakersType } from "./sneakers.types"

export const SneakersService = {
  getAll: async () => {
    const res = await $authHost.get<SneakersType[]>("/sneakers")
    return res.data
  },

  create: async (data: Omit<SneakersType, "id">) => {
    const res = await $authHost.post<SneakersType>("/sneakers", data)
    return res.data
  },
  delete: async (id: number) => {
    const res = await $authHost.delete<SneakersType>(`/sneakers/${id}`)
    return res.data
  },
  update: async (id: number, data: Partial<SneakersType>) => {
    const res = await $authHost.patch<SneakersType>(`/sneakers/${ id }`, data)
    return res.data
  }
}