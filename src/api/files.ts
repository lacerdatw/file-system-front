import client from './client'

export interface FileItem {
  id: string
  filename: string
  size: number | null
  mime_type: string | null
  created_at: string
}

export async function listFiles(): Promise<FileItem[]> {
  const { data } = await client.get<FileItem[]>('/files')
  return data
}

export async function uploadFile(file: File): Promise<FileItem> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await client.post<FileItem>('/files/upload', form)
  return data
}

export async function getDownloadUrl(id: string): Promise<string> {
  const { data } = await client.get<{ url: string }>(`/files/${id}/download`)
  return data.url
}

export async function deleteFile(id: string): Promise<void> {
  await client.delete(`/files/${id}`)
}
