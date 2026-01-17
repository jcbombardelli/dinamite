import chalk from 'chalk';
import { BaseFeature, IFeature } from '../../base/feature.interface';
import inquirer from 'inquirer';
import { pressAnyKeyToContinue } from '../ui';
import { AddConnectionAnswers } from './types';

export default class Settings extends BaseFeature<'settings'> implements IFeature {

  private readonly OPTIONS = [
    { name: '➕ Add Connection', value: 'add_connection' },
    { name: '🔄 Change Connection', value: 'change_connection' },
    { name: chalk.gray('⚙️  Update Preferences'), value: 'update_preferences' },
    { name: chalk.gray('👁️  View Current Settings'), value: 'view_settings' },
    { name: chalk.gray('🗑️  Delete Connection'), value: 'delete_connection' },
    { name: chalk.gray('📤 Export Settings'), value: 'export_settings' },
    { name: chalk.gray('📥 Import Settings'), value: 'import_settings' },
    { name: chalk.gray('♻️  Reset to Default Settings'), value: 'reset_settings' },
    new inquirer.Separator(),
    { name: '🔙 Back to Main Menu', value: 'back' },
  ];


  public async initialize(): Promise<void> {

    do {
      console.clear();
      console.log(chalk.green.bold('⚙️  Settings Feature Initialized! \n'));

      const { setting } = await inquirer.prompt({
        type: 'list',
        name: 'setting',
        message: 'Select a settings option:',
        choices: this.OPTIONS,
        loop: false,
        pageSize: this.OPTIONS.length,
        theme: {
          prefix: chalk.cyan('⚙️ '),
        }
      });

      if(setting === 'back') {
        console.log(chalk.yellow('Returning to Main Menu...'));
        return;
      }

        await this.execute(setting);
        await pressAnyKeyToContinue();

    } while (true);

  }

  public async execute(action: string): Promise<void> {

    switch (action) {
      case 'add_connection':
        await this.addConnection();
        break;
      case 'change_connection':
        await this.changeConnection();
        break;
      case 'update_preferences':
        await this.updatePreferences();
        break;
      case 'view_settings':
        await this.viewSettings();
        break;
      case 'delete_connection':
        await this.deleteConnection();
        break;
      case 'export_settings':
        await this.exportSettings();
        break;
      case 'import_settings':
        await this.importSettings();
        break;
      case 'reset_settings':
        await this.resetSettings();
        break;
      case 'back':
        console.log(chalk.yellow('Returning to Main Menu...'));
        return;
      default:
        console.log(chalk.red('Invalid option selected.'));
    }

  }

  private async addConnection(): Promise<void> {

    const answers = await inquirer.prompt<AddConnectionAnswers>({
      name: {
        type: 'input' as const,
        message: 'Connection Name:',
        validate: (input: string) => input.trim() !== '' || 'Connection name cannot be empty.'
      },
      host: {
        type: 'input',
        message: 'Host Address:',
        validate: (input: string) => input.trim() !== '' || 'Host address cannot be empty.'
      },
      port: {
        type: 'number',
        message: 'Port Number:',
        default: 8080,
        validate: (input: number) => Number.isInteger(input) && input > 0 || 'Please enter a valid port number.'
      },
      username: {
        type: 'input',
        message: 'Username:',
        validate: (input: string) => input.trim() !== '' || 'Username cannot be empty.'
      },
      password: {
        type: 'password',
        message: 'Password:',
        mask: '*',
        validate: (input: string) => input.trim() !== '' || 'Password cannot be empty.'
      },
      enableTrace: {
        type: 'confirm',
        message: 'Enable trace?',
        default: false,
      },
      isDefault: {
        type: 'confirm',
        message: 'Set as default connection?',
        default: false,
      }
    });

    console.clear();
    console.log(chalk.green('\n💚 New connection added successfully!'));
    console.log(`Name: ${answers.name}`);
    console.log(`Host: ${answers.host}`);
    console.log(`Port: ${answers.port}`);
    console.log(`Default: ${answers.isDefault ? 'Yes' : 'No'}`);
  }

  private async changeConnection(): Promise<void> {
    console.log(chalk.blue('\nChange an existing connection\n'));
    // Implementation for changing a connection
  }

  private async updatePreferences(): Promise<void> {
    console.log(chalk.blue('\nUpdate Preferences selected.\n'));
    // Implementation for updating preferences
  }

  private async viewSettings(): Promise<void> {
    console.log(chalk.blue('\nView Current Settings selected.\n'));
    // Implementation for viewing current settings
  }

  private async deleteConnection(): Promise<void> {
    console.log(chalk.blue('\nDelete Connection selected.\n'));
    // Implementation for deleting a connection
  }

  private async exportSettings(): Promise<void> {
    console.log(chalk.blue('\nExport Settings selected.\n'));
    // Implementation for exporting settings
  }

  private async importSettings(): Promise<void> {
    console.log(chalk.blue('\nImport Settings selected.\n'));
    // Implementation for importing settings
  }

  private async resetSettings(): Promise<void> {
    console.log(chalk.blue('\nReset to Default Settings selected.\n'));
    // Implementation for resetting settings to default
  }

}
