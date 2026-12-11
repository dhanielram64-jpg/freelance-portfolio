export interface Task {
  id: number;
  title: string;
  priority: Priority;
  done: boolean;
  note?: string;
}
export type Priority = 'low' | 'normal' | 'high';
export type Result<T> = { ok: true; value: T } | { ok: false; error: string };
