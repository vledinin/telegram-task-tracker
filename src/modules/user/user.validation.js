export function validateTelegramId(telegramId) {
    if (
        !Number.isSafeInteger(telegramId) ||
        telegramId < 1
    ) {
        throw new Error(
            'Telegram ID must be a positive safe integer.'
        )
    }

    return telegramId
}

export function validateUserId(userId) {
    if (
        !Number.isInteger(userId) ||
        userId < 1 ||
        userId > 2147483647
    ) {
        throw new Error('User ID must be a positive integer.')
    }

    return userId
}
