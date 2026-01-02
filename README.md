# Blog Admin

Admin dashboard for managing blog posts and comments.

This is the content management component of a three-part blog system built for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-blog-api) curriculum. It connects to the [blog API](https://github.com/cgrustas/blog-api) and works alongside the [public client](https://github.com/cgrustas/blog-client).

## Tech Stack

- **Framework:** React + Vite
- **Routing:** React Router
- **Testing:** Vitest + React Testing Library
- **Styling:** CSS Modules

## Features

- **Authentication** - Secure login with JWT token management
- **Post Management** - Create, edit, and delete blog posts
- **Publish Control** - Toggle posts between draft and published states
- **Comment Moderation** - Edit or delete any comment on your posts
- **Filtering** - View all posts, published only, or drafts only

## Skills Learned

- Consuming a RESTful API from a React frontend
- Managing JWT tokens on the client (localStorage, Authorization headers)
- React Context API for global authentication state
- Protected routes and conditional rendering based on auth status

## Related Repositories

- [blog-api](https://github.com/cgrustas/blog-api) - RESTful backend with JWT authentication
- [blog-client](https://github.com/cgrustas/blog-client) - Public-facing blog for readers
