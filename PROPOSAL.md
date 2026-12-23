<!-- The project proposal: what the app is, why it is needed and how it is built -->

# Project Proposal: Duender Build Tracker

**Name:** Jason Loveday
**Course:** React.js Fundamentals
**Live site:** https://lovedayduender.netlify.app

## What it is

The Duender Build Tracker is a to-do list app for a real project: building the Duender, a CoreXY 3D printer made from two Ender 3 printers. It keeps the whole build in one place, from testing the donor printers to tuning the first prints.

## The problem

The build has 101 tasks in 13 phases, and the order matters. Eight of the tasks are gates, which are checks that must pass before moving on. For example, the wiring has to be checked for shorts before the power goes on. On a long paper list, a step like that is easy to miss, and missing it can ruin parts.

## Who it is for

It is for the person building the printer. With a different task list, the same app could track any project that is done in phases.

## Features

- Tasks grouped under the 13 build phases
- Adding a task to any phase
- Checking off and deleting tasks
- Gate tasks highlighted so they stand out
- A count of the tasks left
- Progress saved in the browser
- An About page that explains the project
- A layout that works on a computer or a phone

## Tools

| Tool | Why it was picked |
| --- | --- |
| React | The page updates by itself when a task changes |
| Vite | It sets up and runs the project, and the course requires it |
| React Router | It moves between the list and the About page without reloading |
| CSS | It handles the layout, the steampunk theme and phone screens |
| localStorage | It saves progress without needing a server or an account |

## Plan

1. Set up the project and the first component
2. Store the tasks in state and show them on the page
3. Add the form, the checkboxes and the Delete buttons
4. Load the full build list and group it by phase
5. Save progress in the browser
6. Add the About page and routing
7. Style the app and make it fit a phone
8. Test it, write the README and put it online

## Goal

The app is a success if it can be used to run the real build: every task is listed, gates are hard to miss, and progress is still there the next time it is opened.
