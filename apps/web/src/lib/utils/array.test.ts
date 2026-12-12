import { getRandomItemFromArray } from './array';
import { getRandomNumber } from './number';

vi.mock('./number', () => ({
  getRandomNumber: vi.fn()
}));

describe('Функция getRandomItemFromArray:', () => {
  const arr = ['один', 'два', 'три'];
  const randomNumberMock = vi.mocked(getRandomNumber);

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('- возвращает случайный элемент массива', () => {
    randomNumberMock.mockReturnValue(1);

    expect(getRandomItemFromArray(arr)).toBe('два');
    expect(randomNumberMock).toHaveBeenCalledWith(0, 2);
  });

  it('- анализ граничных значений: первый элемент массива', () => {
    randomNumberMock.mockReturnValue(0);

    expect(getRandomItemFromArray(arr)).toBe('один');
  });

  it('- анализ граничных значений: последний элемент массива', () => {
    randomNumberMock.mockReturnValue(2);

    expect(getRandomItemFromArray(arr)).toBe('три');
  });

  it('- если массив содержит один элемент, то возвращает этот элемент', () => {
    const arr = ['один'];
    randomNumberMock.mockReturnValue(0);

    expect(getRandomItemFromArray(arr)).toBe('один');
    expect(randomNumberMock).toHaveBeenCalledWith(0, 0);
  });

  it('- если массив пустой, то возвращает undefined', () => {
    expect(getRandomItemFromArray([])).toBeUndefined();
    expect(randomNumberMock).not.toHaveBeenCalled();
  });
});
