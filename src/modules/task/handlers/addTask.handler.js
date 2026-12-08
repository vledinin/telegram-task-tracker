import { taskService }
    from "../task.service.js"
import { userService }
    from "../../user/user.service.js"
import { ValidationError }
    from '../../../errors/validation.error.js'

export async function handleAddTask(
    ctx
) {

    const telegramId =
        ctx.from.id

    const user =
        await userService.findByTelegramId(
            telegramId
        )

    if (!user) {
        return ctx.reply(
            'User not found'
        )
    }

    const taskText =
        ctx.message.text
            .replace('/addtask', '')
            .trim()

    if (!taskText) {
        return ctx.reply(
            'Please provide task title'
        )
    }

    try {

        const task =
            await taskService.createTaskFromCommand(
                user.id,
                taskText
            )

        await ctx.reply(
            `Task created: ${task.title}`
        )

    } catch (error) {

        if (error instanceof ValidationError) {
            return ctx.reply(
                error.message
            )
        }

        throw error
    }
}
