// Format cents for display, e.g. 1999 -> "$19.99".
export function formatCents(cents) {
  const dollars = Math.floor(cents / 100);
  const rest = cents % 100;
  return `$${dollars}.${rest}`;
}

// Split a total evenly between `people`, for shared carts.
export function splitCents(total, people) {
  const share = Math.round(total / people);
  return Array.from({ length: people }, () => share);
}
