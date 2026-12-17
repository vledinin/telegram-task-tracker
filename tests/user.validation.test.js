import test
    from 'node:test'
import assert
    from 'node:assert/strict'

import {
    validateTelegramId,
    validateUserId
} from '../src/modules/user/user.validation.js'

// validateTelegramId

test('should return a valid Telegram ID', () => {
    const result = validateTelegramId(123456789)

    assert.strictEqual(result, 123456789)
})

test('should throw an error for a Telegram ID equal to zero', () => {
    assert.throws(
        () => validateTelegramId(0),
        {
            message: 'Telegram ID must be a positive safe integer.'
        }
    )
})

test('should throw an error for a negative Telegram ID', () => {
    assert.throws(
        () => validateTelegramId(-123),
        {
            message: 'Telegram ID must be a positive safe integer.'
        }
    )
})

test('should throw an error for a non-integer Telegram ID', () => {
    assert.throws(
        () => validateTelegramId(123.5),
        {
            message: 'Telegram ID must be a positive safe integer.'
        }
    )
})

test('should throw an error for a non-number Telegram ID', () => {
    assert.throws(
        () => validateTelegramId('123456789'),
        {
            message: 'Telegram ID must be a positive safe integer.'
        }
    )
})

test('should throw an error for an unsafe Telegram ID', () => {
    assert.throws(
        () => validateTelegramId(Number.MAX_SAFE_INTEGER + 1),
        {
            message: 'Telegram ID must be a positive safe integer.'
        }
    )
})

// validateUserId

test('should return a valid user ID', () => {
    const result = validateUserId(42)

    assert.strictEqual(result, 42)
})

test('should return the maximum allowed user ID', () => {
    const result = validateUserId(2147483647)

    assert.strictEqual(result, 2147483647)
})

test('should throw an error for a user ID equal to zero', () => {
    assert.throws(
        () => validateUserId(0),
        {
            message: 'User ID must be a positive integer.'
        }
    )
})

test('should throw an error for a negative user ID', () => {
    assert.throws(
        () => validateUserId(-5),
        {
            message: 'User ID must be a positive integer.'
        }
    )
})

test('should throw an error for a non-integer user ID', () => {
    assert.throws(
        () => validateUserId(2.5),
        {
            message: 'User ID must be a positive integer.'
        }
    )
})

test('should throw an error for a non-number user ID', () => {
    assert.throws(
        () => validateUserId('42'),
        {
            message: 'User ID must be a positive integer.'
        }
    )
})

test('should throw an error for a user ID above the allowed limit', () => {
    assert.throws(
        () => validateUserId(2147483648),
        {
            message: 'User ID must be a positive integer.'
        }
    )
})
