export function classNames(
  styles: Record<string, string>,
  ...names: Array<string | false | null | undefined>
) {
  return names
    .filter((name): name is string => Boolean(name))
    .map((name) => styles[name])
    .filter(Boolean)
    .join(' ');
}
