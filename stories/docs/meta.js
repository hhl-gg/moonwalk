/** Component description for the docs page. */
export const describe = (component) => ({ docs: { description: { component } } });

/** For pages that show tokens or markup rather than a component with props. */
export const reference = { controls: { disable: true } };

/** Hide props that cannot be edited as a control. */
export const noControl = (...names) =>
  Object.fromEntries(names.map((name) => [name, { control: false }]));
