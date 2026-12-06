import { averageRating } from '../features/profiles/viewmodel/averageRating';

// Unit test 3 (Farah): the average rating shown on every profile
describe('averageRating', () => {
  test('no reviews gives 0, not NaN', () => {
    expect(averageRating([])).toBe(0);
  });

  test('one review gives its own stars', () => {
    expect(averageRating([{ stars: 4 }])).toBe(4);
  });

  test('several reviews give the average', () => {
    expect(averageRating([{ stars: 5 }, { stars: 4 }])).toBe(4.5);
  });

  test('the average can be a decimal', () => {
    expect(averageRating([{ stars: 5 }, { stars: 4 }, { stars: 4 }])).toBeCloseTo(4.33, 2);
  });
});
