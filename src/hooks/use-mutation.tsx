import { useMutation, useQueryClient } from "@tanstack/react-query"

import { message } from "antd"
import { SneakersService } from "../services/sneakers.service"
import { useNavigate } from "react-router-dom"

export const useCreateSneakers = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    return   useMutation({

        mutationFn: SneakersService.create,
        onSuccess: () => {
            navigate("/admin/hello")
     
            queryClient.invalidateQueries({ queryKey: ["sneakers"] })

        }
    })
}

export const useDeleteSneakers = () => {
    const queryClient = useQueryClient()
    const [messageApi] = message.useMessage()

    return useMutation({
        mutationFn: (id: number) => SneakersService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["sneakers"] })
            messageApi.success("Кроссовки успешно удалены!")
        },
        onError: () => {
            messageApi.error("Ошибка при удалении кроссовок")
        }
    })
}

export const useUpdateSneakers = () => {
  const queryClient = useQueryClient()

  const [messageApi] = message.useMessage()

  return useMutation({
    mutationFn: (updatedItem: { id: number; name?: string; price?: number; image?: string }) =>
      SneakersService.update(updatedItem.id, updatedItem), 
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sneakers"] })
      messageApi.success("Кроссовки успешно обновлены!")

    },
    onError: () => {
      messageApi.error("Ошибка при обновлении кроссовок")
    },
  })
}