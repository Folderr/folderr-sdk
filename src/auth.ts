import { apiKeyClient } from "@better-auth/api-key/client";
import { type BetterAuthClientOptions } from "@better-auth/core";
import { softUserDeletionClient } from "@folderr-dev/better-auth-soft-deletions/client";
import {
	type AdminClientOptions,
	adminClient,
	usernameClient,
} from "better-auth/client/plugins";

export function betterAuthConfigBase(options?: {
	admin?: AdminClientOptions;
	baseOptions?: Omit<Partial<BetterAuthClientOptions>, "plugins">;
}) {
	return {
		...options?.baseOptions,
		sessionOptions: {
			refetchOnWindowFocus: false,
			...options?.baseOptions?.sessionOptions,
		},
		plugins: [
			usernameClient(),
			adminClient(options?.admin),
			softUserDeletionClient(),
			apiKeyClient(),
		],
	} satisfies BetterAuthClientOptions;
}
