export interface IFeature<T extends string = string> {
  featureName: T;
  initialize(): void | Promise<void>;
}

export abstract class BaseFeature<T extends string> implements IFeature<T> {
  public readonly featureName: T;

  constructor(featureName: T) {
    this.featureName = featureName;
  }

  public initialize(): void | Promise<void> {
    throw new Error(`Method 'initialize' not implemented in feature: ${this.featureName}`);
  }


}
