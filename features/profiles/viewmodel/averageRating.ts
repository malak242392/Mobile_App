// The average of the stars, as a plain function (no React), so it can be unit tested (Lab 7, Part 6B).
// No reviews gives 0 (not NaN), so the screen can show "0.0".
export function averageRating(reviews: { stars: number }[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, r) => sum + r.stars, 0); // Lab 4, CartScreen total
  return total / reviews.length;
}
