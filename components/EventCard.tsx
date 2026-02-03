import Link from "next/link";
import Image from "next/image";
import { Event } from "@/lib/contents";

interface Props extends Event {}

const EventCard = (event: Props) => {
  // Get type-specific styling
  const getTypeStyles = (eventType: string) => {
    switch (eventType) {
      case 'conference':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'hackathon':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'meetup':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Link href={`/events/${event.id}`} className="block group">
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
        {/* Event Image */}
        <div className="relative overflow-hidden">
          <Image 
            src={event.image} 
            alt={event.title} 
            width={410} 
            height={300} 
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Event Type Badge */}
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getTypeStyles(event.type)} backdrop-blur-sm`}>
              {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
            </span>
          </div>
        </div>

        {/* Event Content */}
        <div className="p-6">
          {/* Event Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
            {event.title}
          </h3>

          {/* Event Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
            {event.description}
          </p>

          {/* Event Details */}
          <div className="space-y-2 text-sm">
            {/* Date */}
            <div className="flex items-center text-gray-700">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">{event.date}</span>
            </div>

            {/* Location */}
            <div className="flex items-center text-gray-700">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-medium">{event.location}</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center text-blue-600 group-hover:text-blue-700 font-medium text-sm">
              Learn More
              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;