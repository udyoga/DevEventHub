export interface Event {
  id: string;
  title: string;
  image: string;
  date: string;
  location: string;
  type: 'conference' | 'hackathon' | 'meetup';
  description: string;
}

export const upcomingEvents: Event[] = [
  {
    id: "nextjs-conf-2026",
    title: "Next.js Conference 2026",
    image: "/images/nextjs-conf-2026.jpg",
    date: "March 15-16, 2026",
    location: "San Francisco, CA",
    type: "conference",
    description: "The official Next.js conference featuring the latest updates, best practices, and networking opportunities with the React ecosystem."
  },
  {
    id: "react-summit-2026",
    title: "React Summit 2026",
    image: "/images/react-summit-2026.jpg",
    date: "April 22-23, 2026",
    location: "Amsterdam, Netherlands",
    type: "conference",
    description: "Europe's largest React conference with talks from industry leaders and hands-on workshops."
  },
  {
    id: "ai-hackathon-2026",
    title: "AI for Good Hackathon 2026",
    image: "/images/ai-hackathon-2026.jpg",
    date: "March 8-10, 2026",
    location: "Austin, TX",
    type: "hackathon",
    description: "48-hour hackathon focused on building AI solutions for social impact and sustainability."
  },
  {
    id: "js-meetup-march",
    title: "JavaScript Developers Meetup",
    image: "/images/js-meetup-march.jpg",
    date: "March 5, 2026",
    location: "New York, NY",
    type: "meetup",
    description: "Monthly meetup for JavaScript developers featuring lightning talks and networking."
  },
  {
    id: "cloud-native-conf",
    title: "Cloud Native Conference 2026",
    image: "/images/cloud-native-conf-2026.jpg",
    date: "April 12-14, 2026",
    location: "Seattle, WA",
    type: "conference",
    description: "Learn about Kubernetes, Docker, microservices, and cloud-native architectures."
  },
  {
    id: "web3-hackathon",
    title: "Web3 Builder Hackathon",
    image: "/images/web3-hackathon-2026.jpg",
    date: "March 28-30, 2026",
    location: "Miami, FL",
    type: "hackathon",
    description: "Build the future of decentralized applications with blockchain and Web3 technologies."
  },
  {
    id: "python-meetup",
    title: "Python & Data Science Meetup",
    image: "/images/python-meetup-2026.jpg",
    date: "March 12, 2026",
    location: "Boston, MA",
    type: "meetup",
    description: "Explore Python applications in data science, machine learning, and web development."
  },
  {
    id: "devops-conference",
    title: "DevOps World Conference 2026",
    image: "/images/devops-world-2026.jpg",
    date: "April 18-20, 2026",
    location: "Chicago, IL",
    type: "conference",
    description: "Leading conference on DevOps practices, CI/CD, and infrastructure automation."
  },
  {
    id: "mobile-dev-hackathon",
    title: "Mobile Innovation Hackathon",
    image: "/images/mobile-hackathon-2026.jpg",
    date: "March 22-24, 2026",
    location: "Los Angeles, CA",
    type: "hackathon",
    description: "Create the next generation of mobile applications for iOS and Android."
  }
];

export const getEventsByType = (type: Event['type']) => {
  return upcomingEvents.filter(event => event.type === type);
};

export const getEventById = (id: string) => {
  return upcomingEvents.find(event => event.id === id);
};