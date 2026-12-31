const toCamelCase = (name) => name.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());

/** Turns a CSS declaration string into a React style object. Custom properties keep their name. */
export function css(text) {
  const style = {};
  for (const declaration of String(text || '').split(/;(?![^(]*\))/)) {
    const colon = declaration.indexOf(':');
    if (colon < 0) continue;
    const name = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (name && value) style[name.startsWith('--') ? name : toCamelCase(name)] = value;
  }
  return style;
}
