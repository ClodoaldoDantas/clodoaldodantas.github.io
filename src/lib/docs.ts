export const DOC_FOLDERS = [
  { id: 'profile', defaultOpen: true },
  { id: 'work', defaultOpen: false },
  { id: 'education', defaultOpen: false }
] as const

export const DOC_FOLDER_IDS = ['profile', 'work', 'education'] as const

export type DocFolderId = (typeof DOC_FOLDER_IDS)[number]

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/'
}
