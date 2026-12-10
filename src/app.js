import 'dotenv/config'
import { loadBot }
    from './loaders/bot.loader.js'
import { pool }
    from './config/db.js'

async function start() {

    try {

        const result =
            await pool.query(
            'SELECT NOW()'
        )

        console.log(
            'Database connected'
        )

        console.log(
            result.rows[0]
        )

    } catch (err) {

        console.error(
            'Database connection error:',
            err
        )

        process.exitCode = 1
        return
    }

    const bot = await loadBot()

    let isShuttingDown = false

    async function shutdown(signal) {

        if (isShuttingDown) {
            return
        }

        isShuttingDown = true

        let shutdownFailed = false

        console.log(
            `Received ${signal}. Shutting down...`
        )

        try {
            console.log(
                'Stopping bot...'
            )

            bot.stop(signal)

            console.log(
                'Bot stopped.'
            )

        } catch (error) {

            shutdownFailed = true

            console.error(
                'Bot stop error:',
                error
            )

            process.exitCode = 1
        }

        try {
            console.log(
                'Closing database pool...'
            )

            await pool.end()

            console.log(
                'Database pool closed.'
            )

        } catch (error) {

            shutdownFailed = true

            console.error(
                'Database pool shutdown error:',
                error
            )

            process.exitCode = 1
        }

        if (!shutdownFailed) {
            console.log(
                'Application stopped successfully'
            )
        }
    }

    bot.catch(async (err, ctx) => {

        console.error(
            'Bot error:',
            err
        )

        try {
            await ctx.reply(
                'Something went wrong. Please try again later.'
            )
        } catch (replyError) {

            console.error(
                'Failed to notify user:',
                replyError
            )
        }
    })

    console.log(
        'Starting bot...'
    )

    bot.launch().catch((error) => {
        console.error(
            'Bot launch error:',
            error
        )

        process.exitCode = 1
    })

    console.log(
        'Bot launch initiated'
    )

    process.once('SIGINT', () => shutdown('SIGINT'))
    process.once('SIGTERM', () => shutdown('SIGTERM'))
}

start().catch((error) => {
    console.error(
        'Application startup error:',
        error
    )

    process.exitCode = 1
})
