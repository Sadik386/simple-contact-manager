// Simple cn (classname) function to merge class names
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}