export interface GoogleReview {
  id: string
  name: string
  rating: number
  date: string
  text: string
}

/** Representative Google-style reviews for Pancharatan */
export const googleReviews: GoogleReview[] = [
  {
    id: 'r1',
    name: 'Priya Reddy',
    rating: 5,
    date: '2 weeks ago',
    text: 'Best khari in Sultan Bazaar! Fresh puffs every evening and the jar sweets counter is a treat. Staff is warm and quick.',
  },
  {
    id: 'r2',
    name: 'Mohammed Asif',
    rating: 5,
    date: '1 month ago',
    text: 'Landmark bakery beside Dilshad Plaza. Bombay khari, biscuits & cream rolls are always fresh. My family has been coming since years.',
  },
  {
    id: 'r3',
    name: 'Lakshmi Devi',
    rating: 5,
    date: '3 weeks ago',
    text: 'Lovely two-floor shop — clean, bright, and fully vegetarian. Bento cakes for birthdays turned out perfect. Highly recommend.',
  },
  {
    id: 'r4',
    name: 'Rahul Sharma',
    rating: 4,
    date: '2 months ago',
    text: 'Great variety from snacks to dairy. Neon counters look exactly like the photos online. Busy on weekends — go early for khari.',
  },
  {
    id: 'r5',
    name: 'Anitha Rao',
    rating: 5,
    date: '1 week ago',
    text: 'Jar sweets flavours are amazing and the donut display is beautiful. True Hyderabad institution since the 90s.',
  },
]
