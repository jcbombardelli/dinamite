#!/usr/bin/env node
import chalk from 'chalk';
import * as fs from 'node:fs';
import * as path from 'path';
import { Config } from './src/types';
import { DinamiteCLI } from './src/cli';
import { IApplicationInterface } from './src/base/interface';
import { DinamiteAPP } from './src/app';


async function main() {

    console.log(chalk.cyan.bold('Dinamite CLI - Ready to explode!'));

    let config: Config | undefined;
    try {
        const configPath = path.resolve(process.cwd(), 'config.json');
        config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    } catch (e: unknown) {
        console.error(chalk.red.bold('Error loading config.json:'));
        if (e instanceof Error) {
            console.error(chalk.red(e.message));
        } else {
            console.error(chalk.red('An unknown error occurred while loading config.json.'));
        }
        process.exit(1);
    }

    if (!config) {
        console.error(chalk.red.bold('Configuration could not be loaded. Exiting.'));
        process.exit(1);
    }

    const application: IApplicationInterface = (process.argv.length <= 2
        ? new DinamiteAPP()
        : new DinamiteCLI()
    )

    await application.initialize({ config, argv: process.argv });
}

main().catch((e: unknown) => {
    console.error(chalk.red.bold('An unexpected error occurred:'));
    if (e instanceof Error) {
        console.error(chalk.red(e.message));
    } else {
        console.error(chalk.red('An unknown error occurred.'));
    }
    process.exit(1);
});
