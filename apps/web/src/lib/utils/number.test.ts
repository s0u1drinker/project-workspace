import { getRandomNumber } from './number';

describe('Функция getRandomNumber:', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('- возвращает случайное число в заданном диапазоне', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(getRandomNumber(1, 10)).toBe(6);
  });

  it('- анализ граничных значений: минимальное число', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    expect(getRandomNumber(1, 10)).toBe(1);
  });

  it('- анализ граничных значений: максимальное число', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    expect(getRandomNumber(1, 10)).toBe(10);
  });

  it('- корректно работает с отрицательным диапазоном', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(getRandomNumber(-10, -1)).toBe(-5);
  });

  it('- корректно работает с диапазоном, содержащим отрицательные и положительные числа', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(getRandomNumber(-5, 5)).toBe(0);
  });

  it('- если минимальное и максимальное значения равны, возвращает это значение', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(getRandomNumber(5, 5)).toBe(5);
  });
});
