import { random } from 'lodash';
import {
  BankAccount,
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

const mockedRandom = random as jest.MockedFunction<typeof random>;

describe('BankAccount', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create account with initial balance', () => {
    const account = getBankAccount(100);

    expect(account).toBeInstanceOf(BankAccount);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(100);

    expect(() => account.withdraw(150)).toThrow(InsufficientFundsError);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw error when transferring more than balance', () => {
    const fromAccount = getBankAccount(100);
    const toAccount = getBankAccount(50);

    expect(() => fromAccount.transfer(150, toAccount)).toThrow(
      InsufficientFundsError,
    );
    expect(fromAccount.getBalance()).toBe(100);
    expect(toAccount.getBalance()).toBe(50);
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);

    expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
    expect(account.getBalance()).toBe(100);
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);

    expect(account.deposit(25)).toBe(account);
    expect(account.getBalance()).toBe(125);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(100);

    expect(account.withdraw(25)).toBe(account);
    expect(account.getBalance()).toBe(75);
  });

  test('should transfer money', () => {
    const fromAccount = getBankAccount(100);
    const toAccount = getBankAccount(50);

    expect(fromAccount.transfer(30, toAccount)).toBe(fromAccount);
    expect(fromAccount.getBalance()).toBe(70);
    expect(toAccount.getBalance()).toBe(80);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    mockedRandom.mockReturnValueOnce(42).mockReturnValueOnce(1);
    const account = getBankAccount(100);

    await expect(account.fetchBalance()).resolves.toBe(42);
    expect(mockedRandom).toHaveBeenNthCalledWith(1, 0, 100, false);
    expect(mockedRandom).toHaveBeenNthCalledWith(2, 0, 1, false);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(73);

    await account.synchronizeBalance();

    expect(account.getBalance()).toBe(73);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    expect(account.getBalance()).toBe(100);
  });
});
