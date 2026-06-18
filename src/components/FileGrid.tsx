import type { FileItem } from '../api/files'
import FileCard from './FileCard'

interface Props {
  files: FileItem[]
  view: 'grid' | 'list'
  onFileClick: (file: FileItem) => void
  onDelete: (id: string) => void
}

export default function FileGrid({ files, view, onFileClick, onDelete }: Props) {
  return (
    <div className={view === 'grid'
      ? 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 p-6'
      : 'flex flex-col gap-2 p-6 max-w-3xl mx-auto'
    }>
      {files.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          view={view}
          onClick={() => onFileClick(file)}
          onDelete={() => onDelete(file.id)}
        />
      ))}
    </div>
  )
}
