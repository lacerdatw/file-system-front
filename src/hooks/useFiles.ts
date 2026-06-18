import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { listFiles, uploadFile, deleteFile } from '../api/files'

export function useFileList() {
  return useQuery({ queryKey: ['files'], queryFn: listFiles })
}

export function useUpload() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: uploadFile,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['files'] }),
  })
}

export function useDelete() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteFile,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['files'] }),
  })
}
