import type { FileItem } from '../api/files'
import FileCard from './FileCard'

interface Props {
  files: FileItem[]
  onFileClick: (file: FileItem) => void
  onDelete: (id: string) => void
}

export default function FileGrid({ files, onFileClick, onDelete }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-6">
      {files.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          onClick={() => onFileClick(file)}
          onDelete={() => onDelete(file.id)}
        />
      ))}
    </div>
  )
}
