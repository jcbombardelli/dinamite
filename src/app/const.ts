namespace ConsoleStyles {

  const BOLD = '\x1b[1m';
  const ITALIC = '\x1b[3m';
  const RESET = '\x1b[0m';

  export const styleBold = (text: string): string => `${BOLD}${text}${RESET}`;
  export const styleItalic = (text: string): string => `${ITALIC}${text}${RESET}`;

}
