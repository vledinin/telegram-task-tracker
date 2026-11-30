import { validateTelegramId }
    from './user.validation.js'
import { userRepository }
    from './user.repository.js'

export const userService = {

    async ensureUserExists(
        telegramUser
    ) {

        const validatedTelegramId =
            validateTelegramId(telegramUser?.id)

        return userRepository.createUser({
            telegramId: validatedTelegramId,
            username: telegramUser.username,
            firstName: telegramUser.first_name,
        })
    },

    async findByTelegramId(
        telegramId
    ) {

        const validatedTelegramId =
            validateTelegramId(telegramId)

        return userRepository.findByTelegramId(
            validatedTelegramId
        )
    }
}
