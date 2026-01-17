import { Config } from '../types';

export interface InitializeParams {
  argv?: string[];
  config: Config;
}

export interface IApplicationInterface {
  initialize(params: InitializeParams): void | Promise<void>;
}
