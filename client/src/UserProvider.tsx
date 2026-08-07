import { type PropsWithChildren, useState } from "react";
import userContext, { type UserGroup } from "./userContext";

export const UserProvider = ({ children }: PropsWithChildren) => {
    const [group, setGroup] = useState<UserGroup | null>(null);

    const challengeAuth = async () => {
        try {
            const password = prompt("Enter the password for your group to add an event: ");
            const response = await fetch(`/authChallenge?pw=${password}`);
            const data = await response.json()    

            setGroup(data);
        } catch {
            alert('Incorrect password');
        }
    };

    return <userContext.Provider value={{ group, prompt: challengeAuth }}>
        {children}
    </userContext.Provider>
}
