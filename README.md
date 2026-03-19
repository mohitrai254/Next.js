Next.js Project - Full Stack Demo

A comprehensive Next.js project demonstrating key concepts including SSR (Server-Side Rendering), CSR (Client-Side Rendering), dynamic routing, API routes, and data fetching with SWR.

Table of Contents-
A. Overview
B. Project Structure
C. Concepts Covered
D. Getting Started
E. API Endpoints
F. Frontend Endpoints
G. Data Fetching Methods

A. Overview- This project demonstrates modern Next.js patterns for building full-stack applications with:
-Frontend pages with different rendering strategies
-API routes for backend logic
-Dynamic routing with [name] parameters
-Multiple data fetching approaches (SWR, useEffect, Server Components)


B. Project Structure-
app/
├── api/
│   └── hello/
│       └── route.ts           # API endpoint
├── page.tsx                   # Home page (SSG-ready)
├── about/
│   └── page.tsx              # About page
├── users/
│   ├── page.tsx              # Users list (SSR)
│   └── [name]/
│       ├── page.tsx          # Dynamic user profile
│       ├── settings/
│       │   └── page.tsx      # User settings
│       └── ssr/
│           └── page.tsx      # SSR example
├── layout.tsx                # Root layout
└── globals.css               # Global styles


C. Concepts Covered-

1. SSR (Server-Side Rendering)
File: app/users/[name]/ssr/page.tsx
What it is: Data is fetched on the server for every request
When to use: Content that updates frequently, SEO-critical data, personalized pages
Example code:
export default async function UsersPage() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();
  // Renders on server with fresh data
}

2. CSR (Client-Side Rendering)
Files: page.tsx, app/users/[name]/page.tsx
What it is: Component marked with "use client" renders in the browser
When to use: Interactive features, real-time updates, user-specific data
Marked with: "use client" directive at top of file

3. SWR (Stale-While-Revalidate)
File: page.tsx
What it is: Data fetching library with built-in caching and revalidation
Benefits: Automatic refetching, loading states, error handling, cache management.
Example code:
const { data, error, isLoading } = useSWR(
  "https://dummyjson.com/users",
  fetcher
);

4. Dynamic Routes
File: app/users/[name]/page.tsx
What it is: Routes with dynamic segments using [parameter] syntax
Access params with: useParams() hook in client components
Example: /users/john maps to params.name = "john"

5. API Routes
File: route.ts
What it is: Backend functions using Next.js API route handlers
Supports: GET, POST, PUT, DELETE, PATCH methods


D. Getting Started-
Installation
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

The app will be available at http://localhost:3000

Technologies Used-
Next.js 16.1.6 - React framework
React 19.2.3 - UI library
SWR 2.4.1 - Data fetching library
TypeScript 5 - Type safety
Tailwind CSS 4 - Styling
ESLint 9 - Code quality


E. API Endpoints
Public API Routes
1. Hello Endpoint
URL: GET /api/hello
Method: GET
Response: 
{
  "message": "Hello from Next.js API",
  "status": "success"
}

Fetch Example:
const response = await fetch('/api/hello');
const data = await response.json();
console.log(data.message);


F. Frontend Endpoints
1. Home Page
Route: /
File: page.tsx
Rendering: SSG (Static Generation)
Description: Landing page with greeting
2. About Page
Route: /about
File: page.tsx
Rendering: SSG
Description: Static about page
3. Users List (CSR with SWR)
Route: users
File: page.tsx
Rendering: Client-Side Rendering (CSR)
Features:
Fetches from external API (dummyjson.com)
Uses SWR for data fetching
Shows loading state
Displays error state
Lists users dynamically
Data Source: https://dummyjson.com/users
4. Dynamic User Profile (CSR)
Route: /users/[name] (e.g., /users/john)
File: app/users/[name]/page.tsx
Rendering: CSR with dynamic routing
Features:
Extracts name from URL parameters
Navigation buttons to related pages
Demo of useRouter and useParams hooks
5. User Settings (CSR)
Route: /users/[name]/settings (e.g., /users/john/settings)
File: app/users/[name]/settings/page.tsx
Rendering: CSR
Features: Settings page for specific user
6. SSR Example
Route: /users/[name]/ssr
File: app/users/[name]/ssr/page.tsx
Rendering: Server-Side Rendering (SSR)
Features:
Fetches data on the server
Fresh data on every request
Direct async/await in component


G. Data Fetching Methods-
Method 1: SWR (Recommended for CSR)
"use client"
import useSWR from "swr";

const fetcher = (url) => fetch(url).then(res => res.json());
const { data, error, isLoading } = useSWR("https://dummyjson.com/users", fetcher);

if (isLoading) return <div>Loading...</div>;
if (error) return <div>Error loading data</div>;
return <div>{/* Render data */}</div>;

Benefits:
Built-in caching
Automatic refetching
Loading and error states
Lightweight (~2.8kb)

Method 2: useEffect (Traditional CSR)
"use client"
import { useEffect, useState } from "react";

const [data, setData] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/users");
    const json = await res.json();
    setData(json);
  };
  fetchData();
}, []);

Use when: Simple one-time fetch, no need for automatic refetching

Method 3: Direct Fetch in Server Component (SSR)
// NO "use client" directive
export default async function Page() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();
  // Directly return JSX with data
}

Benefits:
No waterfall requests
Secrets kept secure
Smaller JavaScript bundle
Better performance