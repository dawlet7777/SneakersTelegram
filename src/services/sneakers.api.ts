import { useQuery } from "@tanstack/react-query"
import { SneakersService } from "./sneakers.service"
import type { SneakersType } from "./sneakers.types"

export const useGetSneakers = () => {
  return useQuery<SneakersType[]>({
    queryKey: ['sneakers'],
    queryFn: () => SneakersService.getAll(),
  })
}

