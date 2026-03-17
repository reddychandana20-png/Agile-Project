export type EnvName = 'qa' | 'stage' | 'prod';

interface EnvConfig {
  baseUrl: string;
  apiBaseUrl : string;
}

export const ENV_CONFIG: Record<EnvName, EnvConfig> = {
  qa: {
    baseUrl: 'https://www.ixl.com/math',
    apiBaseUrl: 'https://api.yourdomain.com'
  },
  stage: {
    baseUrl: 'https://www.ixl.com/math',
    apiBaseUrl: 'https://api.yourdomain.com'
  },
  prod: {
    baseUrl: 'https://www.ixl.com/math',
    apiBaseUrl: 'https://api.yourdomain.com'
  }
};
