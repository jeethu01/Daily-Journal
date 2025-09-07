# Daily Journal

A simple web app for tracking your daily activities, moods, and thoughts. Built with Next.js and TypeScript.

## Features

- Create, edit, delete, and view journal entries
- Filter entries by search term, mood, and date range
- Entries are stored in browser localStorage for privacy
- Responsive and modern UI with Tailwind CSS
- Footer with GitHub link and copyright

## How I Built This

### 1. Project Setup

- Bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)
- Used TypeScript for type safety
- Added Tailwind CSS for styling

### 2. Core Functionality

- Defined types for journal entries and filters in `types/journal.ts`
- Implemented localStorage utilities in `src/lib/storage.ts` for CRUD operations
- Built main page in `src/app/page.tsx`:
  - Loads entries from localStorage on mount
  - Handles creating, editing, deleting, and viewing entries
  - Applies filters for search, mood, and date range

### 3. Components

- `JournalEntryForm`: Form for adding/editing entries
- `JournalEntryList`: Displays entries with edit, delete, and view options
- `JournalFiltersComponent`: UI for filtering entries

### 4. UI/UX

- Used Tailwind CSS for layout and design
- Added a sticky footer with project info and GitHub link
- Responsive design for desktop and mobile

### 5. How to Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. How to Use

- Click "New Entry" to add a journal entry
- Use filters to search or narrow down entries
- Edit or delete entries as needed
- Click "View" to see entry details

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Project GitHub](https://github.com/yourusername/daily-journal)

## Deploy

Deploy easily on [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

---
```<!-- filepath: d:\AI-Apps\daily-journal\README.md -->
# Daily Journal

A simple web app for tracking your daily activities, moods, and thoughts. Built with Next.js and TypeScript.

## Features

- Create, edit, delete, and view journal entries
- Filter entries by search term, mood, and date range
- Entries are stored in browser localStorage for privacy
- Responsive and modern UI with Tailwind CSS
- Footer with GitHub link and copyright

## How I Built This

### 1. Project Setup

- Bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)
- Used TypeScript for type safety
- Added Tailwind CSS for styling

### 2. Core Functionality

- Defined types for journal entries and filters in `types/journal.ts`
- Implemented localStorage utilities in `src/lib/storage.ts` for CRUD operations
- Built main page in `src/app/page.tsx`:
  - Loads entries from localStorage on mount
  - Handles creating, editing, deleting, and viewing entries
  - Applies filters for search, mood, and date range

### 3. Components

- `JournalEntryForm`: Form for adding/editing entries
- `JournalEntryList`: Displays entries with edit, delete, and view options
- `JournalFiltersComponent`: UI for filtering entries

### 4. UI/UX

- Used Tailwind CSS for layout and design
- Added a sticky footer with project info and GitHub link
- Responsive design for desktop and mobile

### 5. How to Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. How to Use

- Click "New Entry" to add a journal entry
- Use filters to search or narrow down entries
- Edit or delete entries as needed
- Click "View" to see entry details

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Project GitHub](https://github.com/yourusername/daily-journal)

## Deploy

Deploy easily on [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
