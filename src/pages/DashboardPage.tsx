import { useState } from 'react'
import type { FileItem } from '../api/files'
import { useFileList, useDelete } from '../hooks/useFiles'
import EmptyState from '../components/EmptyState'
import FileGrid from '../components/FileGrid'
import FileModal from '../components/FileModal'
import Navbar from '../components/Navbar'

export default function DashboardPage() {
  const { data: files, isLoading } = useFileList()
  const { mutate: remove } = useDelete()
  const [selected, setSelected] = useState<FileItem | null>(null)
  const [view, setView] = useState<'grid' | 'list'>('grid')

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f8fb]">
        <span className="loading loading-spinner loading-md text-base-content/20" />
      </div>
    )
  }

  const hasFiles = files && files.length > 0

  return (
    <div className="min-h-screen bg-[#f8f8fb]">
      {hasFiles && <Navbar view={view} onViewChange={setView} />}

      {hasFiles ? (
        <FileGrid
          files={files}
          view={view}
          onFileClick={setSelected}
          onDelete={(id) => remove(id)}
        />
      ) : (
        <EmptyState />
      )}

      <FileModal file={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
