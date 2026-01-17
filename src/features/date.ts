import chalk from 'chalk';

export const run = () => {
  const today = new Date().toISOString().split('T')[0];
  console.log(`Today's date is: ${chalk.yellow(today)}`);
};
