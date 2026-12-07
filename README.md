# Shravani Karra's website

Live at https://shrav-folio.vercel.app

A one-page site built with React, TypeScript and Vite. It needs no API keys and stores nothing about visitors.

## Update the content

Most of the text is in `src/content.ts`: the places on the map, work, projects, tools, blog posts, and the call times offered in "Want to chat?". The opening line, interests and featured project are in `src/App.tsx`.

## How booking works

The visitor picks a time and opens a ready-made Google Calendar invite, with Shravani as the guest. It reaches her calendar once they save and send it. The site does not check whether she is free.

## Run it

```bash
npm install
npm run dev
```
