import { Star, Clock } from 'lucide-react';
import UserAvatar from './UserAvatar';

export default function MarketplaceItem({ listing, user, size = 'default', onContact }) {
  const isSmall = size === 'small';

  return (
    <div className={`card p-lg hover:shadow-lg transition-all duration-200 ${isSmall ? 'h-48' : 'h-56'}`}>
      <div className="flex items-start gap-md mb-md">
        <UserAvatar user={user} size={isSmall ? 'small' : 'default'} />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold ${isSmall ? 'text-sm' : 'text-base'}`}>
              {user?.username}
            </h3>
            <span className={`px-sm py-1 text-xs rounded-sm capitalize ${
              listing.type === 'developer' ? 'bg-blue-100 text-blue-700' :
              listing.type === 'designer' ? 'bg-purple-100 text-purple-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {listing.type}
            </span>
          </div>
          <div className="flex items-center gap-sm mt-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-xs text-gray-600">(4.8)</span>
          </div>
        </div>
      </div>

      <p className={`text-gray-600 mb-md ${isSmall ? 'text-xs' : 'text-sm'} line-clamp-2`}>
        {listing.description}
      </p>

      <div className="flex flex-wrap gap-sm mb-md">
        {listing.skills.slice(0, 3).map(skill => (
          <span key={skill} className="px-sm py-1 bg-gray-100 text-xs rounded-sm">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-md border-t border-border">
        <div className="flex items-center gap-md">
          <span className="font-semibold text-primary">{listing.price}</span>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <Clock className="w-3 h-3" />
            <span>{listing.availability}</span>
          </div>
        </div>
        <button
          onClick={() => onContact && onContact(listing)}
          className="btn-primary text-xs px-md py-sm"
        >
          Contact
        </button>
      </div>
    </div>
  );
}