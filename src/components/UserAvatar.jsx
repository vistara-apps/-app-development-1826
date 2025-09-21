import { User } from 'lucide-react';

export default function UserAvatar({ user, size = 'default', showStatus = false }) {
  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  return (
    <div className="relative">
      {user?.profilePicUrl ? (
        <img
          src={user.profilePicUrl}
          alt={user.username}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <div className={`${sizeClasses[size]} rounded-full bg-gray-200 flex items-center justify-center`}>
          <User className="w-1/2 h-1/2 text-gray-500" />
        </div>
      )}
      {showStatus && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-surface"></div>
      )}
    </div>
  );
}