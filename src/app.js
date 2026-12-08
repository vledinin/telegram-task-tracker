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
        console.error('Bot launch error:', error)
    })

    console.log(
        'Bot started'
    )

    process.once('SIGINT', () => bot.stop('SIGINT'))
    process.once('SIGTERM', () => bot.stop('SIGTERM'))
}

start().catch((error) => {
    console.error('Application startup error:', error)
})
