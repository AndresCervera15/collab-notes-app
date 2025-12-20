export interface Note {
  id: string;
  title: string;
  content: string; // Lexical JSON serialized state
  createdAt: number;
  updatedAt: number;
  version: number;
  lastEditBy: string;
  conflictHistory: ConflictEvent[];
}

export interface ConflictEvent {
  id: string;
  timestamp: number;
  users: string[];
  resolution: ConflictResolutionType;
  affectedRange: TextRange;
  description: string;
}

export type ConflictResolutionType = "last-write-wins" | "merged" | "manual";

export interface TextRange {
  start: number;
  end: number;
}

export interface NoteEdit {
  id: string;
  noteId: string;
  userId: string;
  userName: string;
  timestamp: number;
  range: TextRange;
  content: string;
  changeType: "insert" | "delete" | "format";
}
