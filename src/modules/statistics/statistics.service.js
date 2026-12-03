import { statisticsRepository }
    from './statistics.repository.js'
import { validateUserId }
    from '../user/user.validation.js'

export const statisticsService = {

    async getUserStatistics(
        userId
    ) {

        const validatedUserId =
            validateUserId(userId)

        const statistics =
            await statisticsRepository.getUserStatistics(
                validatedUserId
            )

        const categories =
            await statisticsRepository.getTasksByCategory(
                validatedUserId
            )

        const priorities =
            await statisticsRepository.getTasksByPriority(
                validatedUserId
            )

        return {
            totalTasks:
            statistics.totalTasks,

            completedTasks:
            statistics.completedTasks,

            activeTasks:
            statistics.activeTasks,

            overdueTasks:
            statistics.overdueTasks,

            categories,

            priorities,
        }
    }
}
