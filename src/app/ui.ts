import chalk from 'chalk';
import inquirer from 'inquirer';
import ora from 'ora';


export const welcomeBanner = (version?: string): string => `
    ${chalk.red.bold('    ╔══════════════════════════════════╗')}
    ${chalk.red.bold('    ║')}      ${chalk.yellow.bold('🧨  D I N A M I T E 🧨')}      ${chalk.red.bold('║')}
    ${chalk.red.bold('    ║')}          ${chalk.yellowBright(`Version: ${version || 'N/A'}`)}          ${chalk.red.bold('║')}
    ${chalk.red.bold('    ║')}    ${chalk.gray('Ready to explode your HSM!')}    ${chalk.red.bold('║')}
    ${chalk.red.bold('    ╚══════════════════════════════════╝')}
  `;

export const pressAnyKeyToContinue = async (): Promise<void> => {
  const spinner = ora({
    text: chalk.gray('Pressione Enter para continuar'),
    spinner: 'dots',
    color: 'cyan',
  }).start();

  try {
    await inquirer.prompt({
      type: 'input',
      name: 'continue',
      message: '',
      transformer: () => '',
    });

    spinner.succeed(chalk.green('Continue...\n'));

  } finally {
    spinner.stop();
  }
};

export const reset = (messages?: string | string[]): void => {
  console.clear();
  console.log(Array.isArray(messages) ? messages.join('\n') : messages || '');
}
