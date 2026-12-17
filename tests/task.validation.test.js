import test
    from 'node:test'
import assert
    from 'node:assert/strict'
import {
    validateDueDate,
    validateTaskCategory,
    validateTaskFilter,
    validateTaskId,
    validateTaskPage,
    validateTaskPriority,
    validateTaskTitle
} from '../src/modules/task/task.validation.js'

// validateTaskTitle

test('should return a valid task title', () => {
    const result = validateTaskTitle('Buy groceries')

    assert.strictEqual(result, 'Buy groceries')
})

test('should throw an error for an empty task title', () => {
    assert.throws(
        () => validateTaskTitle(''),
        {
            message: 'Task title cannot be empty.'
        }
    )
})

test('should throw an error for a task title shorter than 3 characters', () => {
    assert.throws(
        () => validateTaskTitle('Hi'),
        {
            message: 'Task title must contain at least 3 characters.'
        }
    )
})

test('should throw an error for a task title longer than 100 characters', () => {
    const title = 'a'.repeat(101)

    assert.throws(
        () => validateTaskTitle(title),
        {
            message: 'Task title cannot exceed 100 characters.'
        }
    )
})

test('should throw an error for a task title without letters or numbers', () => {
    assert.throws(
        () => validateTaskTitle('---'),
        {
            message: 'Task title must contain at least one letter or number.'
        }
    )
})

test('should trim whitespace from a task title', () => {
    const result = validateTaskTitle('  Buy groceries  ')

    assert.strictEqual(result, 'Buy groceries')
})

// validateDueDate

test('should return a valid due date', () => {
    const result = validateDueDate('2026-12-25')

    assert.strictEqual(result, '2026-12-25')
})

test('should return null when due date is not provided', () => {
    const result = validateDueDate(null)

    assert.strictEqual(result, null)
})

test('should throw an error for an invalid due date format', () => {
    assert.throws(
        () => validateDueDate('25-12-2026'),
        {
            message: 'Invalid date format. Use YYYY-MM-DD'
        }
    )
})

test('should throw an error for a non-existent calendar date', () => {
    assert.throws(
        () => validateDueDate('2026-02-30'),
        {
            message: 'Invalid date format. Use YYYY-MM-DD'
        }
    )
})

// validateTaskPriority

test('should return a valid task priority', () => {
    const result = validateTaskPriority('high')

    assert.strictEqual(result, 'high')
})

test('should normalize task priority', () => {
    const result = validateTaskPriority('  HIGH  ')

    assert.strictEqual(result, 'high')
})

test('should throw an error for an invalid task priority', () => {
    assert.throws(
        () => validateTaskPriority('urgent'),
        {
            message: 'Priority must be low, medium or high'
        }
    )
})

test('should throw an error for a non-string task priority', () => {
    assert.throws(
        () => validateTaskPriority(123),
        {
            message: 'Priority must be low, medium or high'
        }
    )
})

// validateTaskCategory

test('should return a valid task category', () => {
    const result = validateTaskCategory('work')

    assert.strictEqual(result, 'work')
})

test('should normalize task category', () => {
    const result = validateTaskCategory('  WORK  ')

    assert.strictEqual(result, 'work')
})

test('should throw an error for an invalid task category', () => {
    assert.throws(
        () => validateTaskCategory('urgent'),
        {
            message: 'Category must be work, study, home, health, shopping or other'
        }
    )
})

test('should throw an error for a non-string task category', () => {
    assert.throws(
        () => validateTaskCategory(123),
        {
            message: 'Category must be work, study, home, health, shopping or other'
        }
    )
})

// validateTaskPage

test('should return a valid task page', () => {
    const result = validateTaskPage(1)

    assert.strictEqual(result, 1)
})

test('should throw an error for a task page less than 1', () => {
    assert.throws(
        () => validateTaskPage(0),
        {
            message: 'Page must be a positive integer.'
        }
    )
})

test('should throw an error for a non-integer task page', () => {
    assert.throws(
        () => validateTaskPage(1.5),
        {
            message: 'Page must be a positive integer.'
        }
    )
})

test('should throw an error for a non-number task page', () => {
    assert.throws(
        () => validateTaskPage('2'),
        {
            message: 'Page must be a positive integer.'
        }
    )
})

// validateTaskFilter

test('should return all as a valid task filter', () => {
    const result = validateTaskFilter('all')

    assert.strictEqual(result, 'all')
})

test('should return active as a valid task filter', () => {
    const result = validateTaskFilter('active')

    assert.strictEqual(result, 'active')
})

test('should return done as a valid task filter', () => {
    const result = validateTaskFilter('done')

    assert.strictEqual(result, 'done')
})

// validateTaskId

test('should return a valid task ID', () => {
    const result = validateTaskId(42)

    assert.strictEqual(result, 42)
})

test('should throw an error for a task ID equal to zero', () => {
    assert.throws(
        () => validateTaskId(0),
        {
            message: 'Task id must be a positive integer.'
        }
    )
})

test('should throw an error for a negative task ID', () => {
    assert.throws(
        () => validateTaskId(-5),
        {
            message: 'Task id must be a positive integer.'
        }
    )
})

test('should throw an error for a non-integer task ID', () => {
    assert.throws(
        () => validateTaskId(2.5),
        {
            message: 'Task id must be a positive integer.'
        }
    )
})

test('should throw an error for a non-number task ID', () => {
    assert.throws(
        () => validateTaskId('42'),
        {
            message: 'Task id must be a positive integer.'
        }
    )
})
