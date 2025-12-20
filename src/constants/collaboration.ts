export const CONFLICT_WINDOW_MS = 500; // 500ms window for conflict detection

export const COLLABORATOR_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA07A",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E2",
];

export const COLLABORATOR_NAMES = [
  "Alice",
  "Bob",
  "Charlie",
  "Diana",
  "Eve",
  "Frank",
  "Grace",
  "Henry",
];

export const DEFAULT_SIMULATOR_CONFIG = {
  minCollaborators: 2,
  maxCollaborators: 3,
  editIntervalMs: [3000, 8000] as [number, number],
  conflictProbability: 0.3,
  enabled: true,
};

export const DEFAULT_RESOLUTION_CONFIG = {
  preferredStrategy: "last-write-wins" as const,
  allowAutoMerge: false,
  notifyUsers: true,
};
