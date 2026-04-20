interface Config {
  BASE_URL: string;
  API_KEY: string;
  TOKEN: string;
}

const config: Config = {
  BASE_URL: import.meta.env.VITE_BASE_URL as string,
  API_KEY: import.meta.env.VITE_API_KEY as string,
  TOKEN: import.meta.env.VITE_TOKEN as string,
};

export default config;