export type Channel = "ios" | "blocked" | "email" | "push";
type Active = {
  saved: { article: boolean | number; project: boolean | number };
  subscription: PushSubscription;
};
export function channel(): Channel;
export function current(): Promise<Active | null>;
export function subscribe(options?: { project?: boolean }): Promise<Active | null>;
