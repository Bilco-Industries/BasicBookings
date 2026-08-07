import { createContext } from "react";

export type UserGroup = {
  name: string;
  color: string;
  admin: boolean;
}

type UserContext = {
    group: UserGroup | null;
    prompt: () => void;
};

const userContext = createContext<UserContext>({
    group: null,
    prompt: () => null,
})

export default userContext;
