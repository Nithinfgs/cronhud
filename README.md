<div align="center">

# ⏱️ CronHUD
### Visual Cron Jobs Scheduler, Crontab Editor & Task Log Auditor
*Cron job scheduling shouldn't be a mystery. CronHUD parses local crontabs, displays schedules in a calendar timeline grid, and aggregates exit codes and stdout logs in real-time.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://reactjs.org/)
[![Database](https://img.shields.io/badge/Scheduler-node:sqlite-10B981.svg)](https://github.com/Nithinfgs/cronhud)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**A local crontabs scheduler dashboard. Edit task properties, map scheduled daily timeline intervals visually, trigger immediate runs, and monitor exit codes and stdout logs aggregates.**

[Quickstart](#-quickstart) · [Key Features](#-key-features) · [Architecture](#-architecture)

---

</div>

## 🌟 Key Features

- **🧱 Crontab Config Editor**: Visual form controls to configure automation triggers (e.g. `0 2 * * *`) and commands.
- **📅 Daily Timeline queue**: Displays scheduled runs hourly allocations across a clean calendar block grid.
- **💬 Execution logs terminal**: Aggregates stdout, stderr and process exit code statuses in a searchable console.
- **🗃️ Built-in SQLite registry**: Powered by Node's built-in `node:sqlite` database interface to query task execution history.

---

## 🏗️ Architecture

```mermaid
graph TD
    A["🕹️ React App Dashboard"] --> B["⚙️ REST API client Gateway"]
    B -- GET /api/jobs -- C["🗄️ Express Server (Port 3069)"]
    B -- POST /api/job/trigger -- C
    C --> D["🗃️ Built-in Node:SQLite database"]
```

---

## 🚀 Quickstart

### Run locally using the CLI command:

```bash
# Clone repository
git clone https://github.com/Nithinfgs/cronhud.git
cd cronhud

# Install dependencies
npm install

# Start visual workspace
node bin/cronhud.js
```

Open dashboard on **`http://localhost:3068`** and backend sync server on **`http://localhost:3069`**.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

<div align="center">
  <sub>Maintained by <a href="https://github.com/Nithinfgs">@Nithinfgs</a> and the devops developer community.</sub>
</div>
