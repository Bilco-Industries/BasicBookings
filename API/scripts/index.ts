import { input, confirm, password, select } from '@inquirer/prompts';
import { prisma } from '../prisma';
import { gatherCredentials } from './addLogin';

export const addLogin = async () => {
    const { isAdmin, hash } = await gatherCredentials();
    const groups = await prisma.group.findMany({ 
        select: {
            name: true,
            groupId: true,
            active: true
        }, 
        where: { active: true }
    });
    
    const group = await select({ 
        message: "Which group is this login for? ",
        choices: groups.map(({ name, groupId, active }) => ({
            name,
            value: groupId,
            disabled: !active
        }))
    })

    await prisma.auth.create({
        data: {
            hash,
            active: true,
            admin: isAdmin,
            group: {
                connect: {
                    groupId: group
                }
            }
        }
    });
} 

export const createGroup = async () => {
    const name = await input({ message: 'Enter a name for the group: '});
    const color = await input({ message: "Enter the event colour for the group: "});
    const { isAdmin, hash } = await gatherCredentials();
    
    await prisma.group.create({
        data: {
            name,
            defaultColor: color,
            active: true,
            auth: {
                create: {
                    hash,
                    active: true,
                    admin: isAdmin
                }
            }
        }
    });

    console.log('Created group: ' + name)
};


// Chat GPT wrote this, I will attemp to explain it.
/*
    This function is called when this script is run from the command line
    It gets the first param passed to this script
    It then imports this file as a module (which is a bit weird)
    it uses the first param as a key to check if there is a function with that name 
    if there is a function that matches, it will run it

    In short it means that we can do `tsx ./index.ts createGroup` to run the createGroup function
*/
const main = async () => {
    if (import.meta.main) {
        // process.argv = [node, file, funcName, ...args]
        const [, , funcName, ...args] = process.argv;

        // `import.meta` gives you the current module record.
        // Its `url` can be used with `import()` to get a fresh namespace.
        const mod = await import(import.meta.url);
        const fn = (mod as any)[funcName];

        if (typeof fn === "function") {
            const result = fn(...args);
            if (result instanceof Promise) await result;
        } else {
            console.error(`No exported function named "${funcName}"`);
            process.exit(1);
        }
    }    
};

main()