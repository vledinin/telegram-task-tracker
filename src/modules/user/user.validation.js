import { ValidationError }
    from '../../errors/validation.error.js'

export function validateTelegramId(telegramId) {
    if (
        !Number.isSafeInteger(telegramId) ||
        telegramId < 1
    ) {
        throw new ValidationError(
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
        throw new ValidationError('User ID must be a positive integer.')
    }

    return userId
}
