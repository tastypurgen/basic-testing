import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('lodash', () => ({
  throttle: jest.fn((callback: (...args: string[]) => unknown) => callback),
}));

jest.mock('axios', () => ({
  create: jest.fn(),
}));

const mockedAxios = axios as jest.Mocked<typeof axios>;
const mockedGet = jest.fn();

describe('throttledGetDataFromApi', () => {
  beforeEach(() => {
    mockedGet.mockResolvedValue({ data: { id: 1, title: 'test' } });
    mockedAxios.create.mockReturnValue({
      get: mockedGet,
    } as unknown as ReturnType<typeof axios.create>);
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/posts/1');

    expect(mockedAxios.create).toHaveBeenCalledTimes(1);
    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi('/comments/1');

    expect(mockedGet).toHaveBeenCalledTimes(1);
    expect(mockedGet).toHaveBeenCalledWith('/comments/1');
  });

  test('should return response data', async () => {
    await expect(throttledGetDataFromApi('/posts/1')).resolves.toStrictEqual({
      id: 1,
      title: 'test',
    });
  });
});
