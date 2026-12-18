export function projectSourceRevision(file: string): Promise<string>
export function assertProjectSourceRevision(
  sourceRevision: string | undefined,
  currentRevision: string,
  id: string,
): void
