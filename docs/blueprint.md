# **App Name**: TimeWise Track

## Core Features:

- Project Creation: Allows the user to create a new project with a name and creation date.
- Project Selection: Allows the user to select a project as the active project.
- Time Tracking: A timer that tracks time in hh:mm:ss format, started and stopped by the user.
- Time Logging: Automatically logs the date, start time, end time, and duration when the timer is stopped.
- Daily Summaries: Automatically sums time blocks for each day.
- Reporting: Generates a report showing total hours accumulated per project and daily hours within each project, and filter reports by project.
- Session Persistence: Automatically retrieve user's data even after closing/reopening the browser. Using local storage with SQLite as preferred option.

## Style Guidelines:

- Primary color: Soft blue (#90AFC5) to promote calm focus.
- Background color: Light gray (#F0F4F7) for comfortable contrast.
- Accent color: Muted green (#A2D4AB) for indicating start/stop actions.
- Body and headline font: 'Inter', a grotesque-style sans-serif suitable for user interface.
- Minimalist icons for actions (start, stop, create, etc.) and project states.
- Clean layout with clear divisions between sections for project selection, timer display, and reporting.
- Subtle transitions when starting/stopping timer or navigating between views.