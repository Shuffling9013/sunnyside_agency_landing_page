declare namespace NodeJS {
  interface ProcessEnv {
    readonly TEST_SERVER_URL: string;
    readonly APP_URL: string;
  }
}
