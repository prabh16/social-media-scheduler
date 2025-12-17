📅 Social Media Scheduler

🔗 Project Overview

The Social Media Scheduler is a frontend-only web application that allows users to create, preview, schedule, and manage social media posts in one place. Users can select platforms, upload images, set future date & time, and manage scheduled posts efficiently.

This project was migrated from Vanilla JavaScript to React, while keeping the UI and styling unchanged, to demonstrate better state management, reusability, and scalability.

✨ Features

📝 Create social media posts with title and content

🖼 Upload and preview images before scheduling

📅 Schedule posts using date & time picker

📱 Select multiple platforms (Twitter/X, Facebook, Instagram, LinkedIn)

🗑 Delete scheduled posts

💾 Persistent storage using LocalStorage

⚡ Built with React + Vite for fast development

🛠 Tech Stack

Frontend

React (Hooks) – useState, useEffect
Vite – development & build tool
HTML5
CSS3
JavaScript (ES6+)

Storage

Browser LocalStorage (no backend)

UI & Icons

Font Awesome (CDN)

📂 Project Structure

```
social-media-scheduler-react/
│
├── index.html
├── package.json
├── vite.config.js
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   │
│   ├── hooks/
│   │   └── usePosts.js
│
└── README.md
```

🔁 Migration: Vanilla JavaScript → React

Initially, this project was built using Vanilla JavaScript, which involved:

Manual DOM manipulation (getElementById, createElement)

Event listeners (addEventListener)

Manual UI updates using innerHTML

Custom state syncing with LocalStorage

Problems with Vanilla JS

Difficult state management as the app grew

Repetitive DOM manipulation code

Harder to maintain and scale

React Solution

Replaced manual DOM updates with React state

Used useState for form and post data

Used useEffect to sync state with LocalStorage

Used JSX and .map() for rendering posts dynamically

This migration improved code clarity, maintainability, and scalability.

🚀 How to Run the Project
1️⃣ Install dependencies
npm install

2️⃣ Start the development server
npm run dev

3️⃣ Open in browser
http://localhost:5173

🧪 How to Use

Enter post title and content

(Optional) Upload an image

Select one or more platforms

Choose a future date & time

Click Schedule Post

View scheduled posts on the right

Delete posts using the 🗑 icon

Refresh page → data persists

📌 Validation Rules

All required fields must be filled

Posts cannot be scheduled in the past

Multiple platforms can be selected

22BCS15639 | Prabhnoor | 22CSEbXL-15
