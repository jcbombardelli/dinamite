export interface Feature {
    name: string;
    enabled: boolean;
    description: string;
}

export interface Config {
    version: string;
    features: {
        [key: string]: Feature;
    };
}
