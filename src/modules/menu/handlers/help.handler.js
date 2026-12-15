export async function handleShowHelp(
    ctx
) {

    const message = `
🤖 Task Tracker Bot

📋 My Tasks
Show all your tasks.

➕ Add Task
Create a new task.

📊 Statistics
View statistics about your tasks.

❓ Help
Show this help message.

⌨ You can also use commands:

/tasks
/addtask
/done
/delete
`

    await ctx.reply(
        message
    )
}
