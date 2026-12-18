# Telegram Task Tracker

A Telegram bot for managing personal tasks. Users can create, edit, complete, delete, and organize tasks by priority and category.

## Features

- Create, edit, and delete tasks.
- Set due dates for tasks.
- Assign priorities: low, medium, and high.
- Organize tasks into categories.
- Filter tasks by completion status.
- Browse tasks using pagination.
- View task statistics.

## Tech Stack

- **Node.js** — JavaScript runtime.
- **Telegraf** — Telegram Bot API framework.
- **PostgreSQL** — relational database.
- **pg** — PostgreSQL client for Node.js.

## Architecture

The project follows a layered architecture:

- **Handlers** — process incoming Telegram updates and user interactions.
- **Services** — contain business logic and validation.
- **Repositories** — handle database queries and data access.

## Requirements

- Node.js (LTS version recommended)
- PostgreSQL
- A Telegram bot token

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/vledinin/telegram-task-tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd telegram-task-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```
   On Windows Command Prompt, use:
   ```bash
   copy .env.example .env
   ```
   Open `.env` and configure your Telegram bot token and PostgreSQL connection string. The .env file contains sensitive information and must not be committed to the repository.

5. Create a PostgreSQL database:

   - Open pgAdmin and connect to your PostgreSQL server.
   - Right-click **Databases** and select **Create → Database**.
   - Enter a database name, for example `task_tracker`.
   - Save the database.

6. Create the database tables:

   - Select the newly created database in pgAdmin.
   - Open **Query Tool**.
   - Open the `database/schema.sql` file from the project.
   - Copy its contents into Query Tool and execute the SQL script.

   This will create the `users` and `tasks` tables required by the application.

7. Make sure the `DATABASE_URL` variable in `.env` points to the database you created.

## Environment Variables

Configure the following variables in your `.env` file:

```env
BOT_TOKEN=your_telegram_bot_token
DATABASE_URL=postgresql://user:password@localhost:5432/task_tracker
```

## Running the Bot

Start the application:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

## Testing

The project includes automated tests for task and user validation.

To run the tests:

```bash
npm test
```
