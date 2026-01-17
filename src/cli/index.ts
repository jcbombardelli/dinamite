import { Command } from 'commander';
import { IApplicationInterface, InitializeParams } from '../base/interface';
import ora from 'ora';
import chalk from 'chalk';
import path from 'node:path';

export class DinamiteCLI implements IApplicationInterface {
  

  private readonly program: Command;

  constructor() {
    this.program = new Command();
  }

  public initialize(params: InitializeParams): void {
    this.program.version(params.config.version || '0.0.0')

    const featureKeys = Object.keys(params.config.features);
    for (const key of featureKeys) {
        const feature = params.config.features[key];
        if (feature && feature.enabled) {
            this.program
                .command(key)
                .description(feature.description)
                .action(async () => await this.runFeature(key));
        }
    }
    this.program.parse();
  }

  private async runFeature(key: string) {
  
    const spinner = ora(`Loading feature '${chalk.yellow(key)}'...`).start();
    try {
        const _dirname = process.cwd();
        const featureModulePath = path.join(_dirname, 'src', 'features', key);
        const featureModule: any = await import(featureModulePath);

        if (featureModule && typeof featureModule.run === 'function') {
            spinner.succeed(`Feature '${chalk.green(key)}' loaded. \n\n`);
            featureModule.run();
        } else {
             spinner.fail(chalk.red(`Feature '${key}' is misconfigured. 'run' function not found. \n\n`));
        }
    } catch (e: unknown) {
        spinner.fail(chalk.red(`Failed to load feature '${key}'.`));
        if (e instanceof Error) {
            console.error(chalk.red(e.message));
        } else {
            console.error(chalk.red('An unknown error occurred while loading the feature.'));
        }
    }
  }
}
