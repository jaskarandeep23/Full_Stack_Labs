# Full Stack Labs

## Lab 5.2 – TanStack Query Integration

### 1. What change I wanted to make in my application

For this lab, I wanted to improve how the Pixell River Financial application fetches and manages data from the backend. Previously, the application used useEffect and useState to retrieve employee and role information. I wanted to replace this manual approach with a more efficient solution that supports data caching, loading states, error handling, and automatic data refreshing after new records are added.

### 2. What tools I used to make this change

I used TanStack Query, also known as React Query, to manage server data in my React application. I installed the library using npm and configured QueryClient and QueryClientProvider in the main.tsx file. I used useQuery to retrieve employee and role information and invalidateQueries to refresh the cached data after adding new records. I also used Chrome Developer Tools to observe network requests during testing.

### 3. How this change affects the user experience

This change improves the user experience by reducing unnecessary requests to the backend. When users navigate between the employee directory and organization pages, previously fetched data can be reused from the cache. The application also displays loading messages and handles errors when data cannot be retrieved. After adding an employee or role, the information is refreshed automatically without requiring the user to reload the entire website.

### 4. How this change affects my understanding of the application

This lab helped me understand the difference between local component state and server state. I learned that managing backend data manually can require additional code and repeated logic. TanStack Query provides a simpler way to manage fetching, caching, and refreshing data. I also learned how an external library can improve an existing full-stack application without changing its backend, database structure, or Clerk authentication system.