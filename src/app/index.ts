import { IApplicationInterface, InitializeParams } from '../base/interface';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import path from 'node:path';
import { pressAnyKeyToContinue, reset, welcomeBanner } from './ui';
import { IFeature } from '../base/feature.interface';

export class DinamiteAPP implements IApplicationInterface {

  private readonly savedMessages: string[];

  constructor() {
      this.savedMessages = [];
  }

  async initialize(params: InitializeParams): Promise<void> {
    console.clear();
    this.savedMessages.push(welcomeBanner(params.config.version));
    await this.start(params);
  }

  private async start(params: InitializeParams): Promise<void> {
    try {

      const enabledFeatures = Object.entries(params.config.features)
        .filter(([,feature]) => feature.enabled)
        .map(([key, feature]) => ({
            name: `${feature.name || key} - ${chalk.gray(feature.description)}`,
            value: key,
        }));

      if (enabledFeatures.length === 0) {
        console.log(chalk.yellow('No features are currently enabled in config.json.'));
        return;
      }

      do {
        reset(this.savedMessages);

        const choices = [
          ...enabledFeatures,
          new inquirer.Separator(),
          { name: chalk.red('🏃 Exit'), value: 'exit' }
        ];

        const { selectedFeature } = await inquirer.prompt({
          type: 'list',
          name: 'selectedFeature',
          message: 'Which feature would you like to run ?\n',
          choices: choices,
          loop: true,
          theme: {
            prefix: chalk.cyan('🧨'),
          }
        });

        if (selectedFeature === 'exit') {
          console.log(chalk.yellow('\nGoodbye! 👋'));
          process.exit(0);
        }

        if (selectedFeature) {
          await this.runFeature(selectedFeature);
        }

        await pressAnyKeyToContinue();
      } while (true);

    } catch (e: unknown) {
        if (e instanceof Error && e.message.includes('User force closed')) {
            console.log(chalk.yellow('\nProgram closed. Goodbye! 👋'));
            process.exit(0);
        }

        console.error(chalk.red.bold('An error occurred during interactive mode:'));
        if (e instanceof Error) {
            console.error(chalk.red(e.message));
        } else {
            console.error(chalk.red('An unknown error occurred.'));
        }
    }
  }

  private async runFeature(key: string): Promise<void> {
    const spinner = ora(`Loading feature '${chalk.yellow(key)}'...`).start();
    try {
      const _dirname = process.cwd();
      const featureModulePath = path.join(_dirname, 'src', 'app', 'feature', `${key}.app`);
      const featureModule: any = await import(featureModulePath);

      const clazz = featureModule?.default;
      if (clazz && typeof clazz === 'function') {
        const featureInstance = new clazz(key) as IFeature;
        spinner.succeed(`Feature '${chalk.green(key)}' loaded. \n\n`);
        await featureInstance.initialize();
      } else {
        spinner.fail(chalk.red(`Feature '${key}' is misconfigured. Default export class not found.`));
      }

      //   if (featureModule && typeof featureModule.default === 'function') {
      //     spinner.succeed(`Feature '${chalk.green(key)}' loaded.`);
      //     const featureInstance = new featureModule.default(key) as { run: () => void | Promise<void> };
      //     await featureInstance.run();
      //   } else {
      //     spinner.fail(chalk.red(`Feature '${key}' is misconfigured. Default export not found.`));
      //   }

    } catch (error: any) {
        spinner.fail(chalk.red(`Failed to load feature '${key}'. Error: ${error.message}`));
      // }
      // try {
      //     const featureModulePath = path.join(__dirname, '..', 'features', key);
      //     const featureModule: any = await import(featureModulePath);

      //     if (featureModule && typeof featureModule.run === 'function') {
      //         spinner.succeed(`Feature '${chalk.green(key)}' loaded.`);
      //         await featureModule.run();
      //     } else {
      //         spinner.fail(chalk.red(`Feature '${key}' is misconfigured. 'run' function not found.`));
      //     }
      // } catch (e: unknown) {
      //     spinner.fail(chalk.red(`Failed to load feature '${key}'.`));
      //     if (e instanceof Error) {
      //         console.error(chalk.red(e.message));
      //     } else {
      //         console.error(chalk.red('An unknown error occurred while loading the feature.'));
      //     }
    } finally {
      spinner.stop();
    }
  }
}
