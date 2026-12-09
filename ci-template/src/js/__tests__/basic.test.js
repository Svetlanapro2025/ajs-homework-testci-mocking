import {getLevel} from '../basic';
import fetchData from '../http';
jest.mock('../http');
fetchData.mockReturnValue({ status: 'ok', level: 5 });

test('should return level', () => {
  const result = getLevel(1);

  expect(result).toBe('Ваш текущий уровень: 5');
});

test('should return unavailable message', () => {
  fetchData.mockReturnValue({ status: 'error' });
  const result = getLevel(1);

  expect(result).toBe('Информация об уровне временно недоступна');
});


