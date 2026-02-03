import EventCard from '@/components/EventCard';
import ExploreBtn from '@/components/ExploreBtn';
import { upcomingEvents } from '@/lib/contents';

const Home = () => {
    // Get first 6 events for the homepage
    const featuredEvents = upcomingEvents.slice(0, 6);

    return (
        <section>
            <h1 className="text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>
            <ExploreBtn />
            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                    {upcomingEvents.map((event) => (
                        <li key={event.id} className="list-none">
                            <EventCard {...event} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}


export default Home