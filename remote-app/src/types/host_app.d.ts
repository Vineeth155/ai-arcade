declare module "host_app/usePlayground" {
  export function usePlayground(): {
    user: any;
    loading: boolean;
    isAuthenticated: boolean;

    signIn(): Promise<void>;
    signOut(): Promise<void>;

    messagesSent: number;

    model: string;

    setModel(model: string): void;

    sendPlaygroundMessage(
      playground: string,
      message: string,
      prompt?: string,
      history?: any[]
    ): Promise<string>;
  };
}
