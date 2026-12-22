// Rules of the Newsletter form, without React so they can be tested on their own.

/** Good enough to catch typos ("ana@", "ana@mail"). Whether the address exists only the confirmation email can tell. */
export const isEmail = (text) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(text.trim())
