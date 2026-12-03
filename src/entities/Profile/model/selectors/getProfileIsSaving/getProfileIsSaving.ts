import type { StateSchema } from "@/app/providers/StoreProvider";

export const getProfileIsSaving = (state: StateSchema) => state.profile?.isSaving ?? false;
