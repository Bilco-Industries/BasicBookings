import { input, confirm } from '@inquirer/prompts';
import argon2 from 'argon2';

export const gatherCredentials = async () => {
    const isAdmin = await confirm({ message: 'Is this user an admin?' });
    const password = await input({ message: "Enter a password for this user: " })
    const hash = await argon2.hash(password);

    return { isAdmin, hash }
}