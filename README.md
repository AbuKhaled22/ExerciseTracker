# ExerciseTracker (Educational Project)

An education-focused project for learning Exercise Tracker API flow and URL patterns.

## Features

- Create user simulation (`POST /api/users`)
- Add exercise simulation (`POST /api/users/:_id/exercises`)
- Read logs simulation (`GET /api/users/:_id/logs?[from][&to][&limit]`)
- Live API simulator with copy URL and copy cURL actions
- Built-in dark/light theme toggle (saved in `localStorage`)

## Purpose

This project helps learners understand:

- how endpoint URLs are structured
- when to use path parameters (`:_id`)
- how optional query parameters (`from`, `to`, `limit`) affect logs requests

## How to run

- Open `index.html` directly in your browser, or
- Serve the folder using any static file server

## Notes

- This project is for educational purposes (no backend, no database).
- Data is mocked in browser memory and resets on refresh.
- Seed users:
  - `u1001` (`john`)
  - `u1002` (`sara`)
