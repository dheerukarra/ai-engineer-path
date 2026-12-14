// «x» in prompt text becomes `x` (inline code) so prompts can live in JS template literals.
export const md = (s) => s.replace(/[«»]/g, '`');

export const CS50P = 'https://cs50.harvard.edu/python';
export const lecture = (n) => `${CS50P}/weeks/${n}/`;
export const pset = (n) => `${CS50P}/psets/${n}/`;
