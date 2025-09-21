import { useState } from 'react';
import { X, GitFork } from 'lucide-react';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

export default function ForkModal({ project, onClose, onFork, isOpen }) {
  const [projectName, setProjectName] = useState(`${project?.projectName || ''} Fork`);
  const [isForking, setIsForking] = useState(false);

  const handleFork = async () => {
    if (!projectName.trim()) return;
    
    setIsForking(true);
    try {
      await onFork(project.projectId, projectName.trim());
      onClose();
    } catch (error) {
      console.error('Fork failed:', error);
    } finally {
      setIsForking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-md z-50">
      <div className="card p-xl max-w-md w-full mx-md animate-scale-in">
        <div className="flex items-center justify-between mb-lg">
          <div className="flex items-center gap-md">
            <GitFork className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Fork Project</h2>
          </div>
          <button
            onClick={onClose}
            className="p-sm rounded-md hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-lg">
          <p className="text-sm text-gray-600 mb-md">
            You're about to fork "{project?.projectName}". Give your fork a new name:
          </p>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full p-md border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Enter project name"
          />
        </div>

        <div className="flex gap-md">
          <SecondaryButton onClick={onClose} className="flex-1">
            Cancel
          </SecondaryButton>
          <PrimaryButton
            onClick={handleFork}
            disabled={!projectName.trim() || isForking}
            className="flex-1"
          >
            {isForking ? 'Forking...' : 'Fork Project'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}