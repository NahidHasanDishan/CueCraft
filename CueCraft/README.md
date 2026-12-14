# CueCraft
### Live Event Backstage Coordination & Show Management System

CueCraft is a web-based live event backstage coordination and show management system designed to simplify communication and coordination between stage managers, performers, and technical crew.

It provides a centralized platform for managing events, organizing performances, tracking readiness, and coordinating backstage activities.

## Features

- **Role-Based Access:** Separate interfaces for Stage Managers, Performers, and Technical Crew.
- **Event Management:** Create and manage live events.
- **Team Management:** Organize team members and their roles.
- **Performance Management:** Manage acts and performance details.
- **Readiness Tracking:** Monitor preparation and readiness status.
- **Cue Coordination:** Manage standby and go cues during live events.
- **Centralized Management:** Keep event-related information organized in one system.

## Technology Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js
- **Database:** SQL-based schema (`schema.sql`)
- **Package Management:** npm

## Project Structure

```text
CueCraft/
├── data/
├── database/
│   └── schema.sql
├── public/
│   ├── index.html
│   ├── team.html
│   ├── tw.css
│   └── screenshots/
├── src/
│   ├── db.js
│   └── logic.js
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── SCREENSHOT_CODE_MAP.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- The database required by the project

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/NahidHasanDishan/CueCraft.git
```

**2. Navigate to the project directory**

```bash
cd CueCraft
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the database**

Check `src/db.js` and configure the database connection according to your environment.

The database schema is available in:

```text
database/schema.sql
```

**5. Start the application**

```bash
npm start
```

Open the local URL displayed in your terminal to access the application.

## Screenshots

Application screenshots are available in the `public/screenshots/` directory.

## Repository

GitHub: https://github.com/NahidHasanDishan/CueCraft

## Author

**Md. Nahid Hasan Dishan**

- GitHub: https://github.com/NahidHasanDishan
- Portfolio: https://nahid-hasan-dishan.netlify.app/

---

*CueCraft — Bringing backstage coordination together for smoother live events.*