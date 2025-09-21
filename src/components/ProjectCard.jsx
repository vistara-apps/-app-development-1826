import { GitFork, Users, ExternalLink } from 'lucide-react';
import UserAvatar from './UserAvatar';

export default function ProjectCard({ project, user, variant = 'default', onFork }) {
  const isCompact = variant === 'compact';

  return (
    <div className={`card p-lg hover:shadow-lg transition-all duration-200 ${isCompact ? 'h-48' : 'h-64'}`}>
      <div className="flex items-start justify-between mb-md">
        <div className="flex items-center gap-md">
          <UserAvatar user={user} size="small" />
          <div>
            <h3 className={`font-semibold ${isCompact ? 'text-sm' : 'text-base'}`}>
              {project.projectName}
            </h3>
            <p className="text-xs text-gray-600">by {user?.username}</p>
          </div>
        </div>
        <div className="flex gap-sm">
          <button
            onClick={() => onFork && onFork(project)}
            className="p-sm rounded-md hover:bg-gray-100 transition-colors"
            title="Fork Project"
          >
            <GitFork className="w-4 h-4" />
          </button>
          <button className="p-sm rounded-md hover:bg-gray-100 transition-colors">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className={`text-gray-600 mb-md ${isCompact ? 'text-xs' : 'text-sm'} line-clamp-2`}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-sm mb-md">
        {project.tags.slice(0, 3).map(tag => (
          <span key={tag} className="px-sm py-1 bg-gray-100 text-xs rounded-sm">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-md border-t border-border">
        <div className="flex items-center gap-md text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <GitFork className="w-3 h-3" />
            <span>{project.forks}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{project.collaborators}</span>
          </div>
        </div>
        <span className={`px-sm py-1 text-xs rounded-sm ${
          project.status === 'active' ? 'bg-accent/20 text-accent' : 'bg-gray-100 text-gray-600'
        }`}>
          {project.status}
        </span>
      </div>
    </div>
  );
}