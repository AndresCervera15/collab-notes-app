import { NoteEdit, TextRange } from "./note.types";

export interface VirtualCollaborator {
  id: string;
  name: string;
  color: string;
  avatar: string;
  isActive: boolean;
  behaviorProfile: BehaviorProfile;
}

export type BehaviorProfile =
  | "aggressive" // edits every 2-4 seconds
  | "moderate" // edits every 5-8 seconds
  | "passive"; // edits every 10-15 seconds

export interface CollaborationState {
  activeNoteId: string | null;
  collaborators: VirtualCollaborator[];
  pendingEdits: NoteEdit[];
  isSimulationActive: boolean;
}

export interface DetectedConflict {
  id: string;
  noteId: string;
  edits: PendingEdit[];
  detectedAt: number;
  overlapRange: TextRange;
  severity: "low" | "medium" | "high";
}

export type PendingEdit = NoteEdit;

export interface ResolutionResult {
  strategy: "last-write-wins" | "three-way-merge" | "manual";
  winningEdit: PendingEdit | null;
  losingEdits: PendingEdit[];
  finalContent: string;
  message: string;
}
