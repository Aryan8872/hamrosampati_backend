export const CacheKeys = {
  ALL_PROPERTIES: 'property:all',
  FEATURED_PROPERTIES: 'featuredProperty:all',
  PROPERTY_BY_ID: (id) => `property:${id}`,
  SEARCH: (params) => `search:${params}`,
  ALL_TOUR_BOOKINGS: 'tourBooking:all',
  TOUR_BOOKINGS_BY_ID: (id) => `tourBooking:${id}`,
  TOUR_BOOKINGS_BY_USER_ID: (id) => `tourBooking:user:${id}`,
  RESET_PASS: (userId) => `reset:user:${userId}`,
  RECENT_PROPERTIES: `recentProperties`,
  RECENT_BLOGS: `recentBlogs`
};