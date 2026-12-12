export interface User {
  id: string;
  username: string;
  name?: string;
  avatar?: string;
}

export interface UserSchema {
  authData?: User;
  isInitialized?: boolean;
  users?: User[];
  usersIsLoading?: boolean;
  usersError?: string;
}
