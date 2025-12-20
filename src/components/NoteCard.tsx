import React from 'react';
import { Note } from '../types';
import { formatDate } from '../utils';
import { Button } from './Button';

interface NoteCardProps {
  note: Note;
  onOpen: () => void;
  onDelete: () => void;
}

export const NoteCard = ({ note, onOpen, onDelete }: NoteCardProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 truncate flex-1">
          {note.title || 'Untitled'}
        </h3>
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500 ml-2"
          aria-label="Delete"
        >
          ×
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3 min-h-[60px]">
        {note.content || 'Empty note'}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{formatDate(note.updatedAt)}</span>
        <Button onClick={onOpen} className="text-sm">
          Open →
        </Button>
      </div>
    </div>
  );
};
