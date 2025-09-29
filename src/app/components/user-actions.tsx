"use server"

import { prisma } from "../../../library-prisma/prisma"
import * as bcrypt from 'bcrypt';

// Define type for inputs
type UpdateUserInput = {
    id: number;
    name: string;
    email: string;
    password?: string;
}

/**
 * Get All Users
 * @returns
 */
export async function getUsers() {
    return await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            created_at: true,
        },
        orderBy: {
            id: "asc"
        }
    })
}


/**
 * Add User
 * @param data 
 * @returns
 */
export async function addUser( data: { name: string; email: string; password: string;}) {

    if (!data.password || data.password.trim() === "") {
        throw new Error("Password is required");
    }

    const saltOrRound = Number(process.env.SALT_ARGUMENT);
    const pass = await bcrypt.hash(data.password, saltOrRound);

    try {
        await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: pass,
            }
        })
    } catch (error) {
        console.log(error)
    }
}

/**
 * Update User
 * @param data 
 * @returns
 */
export async function updateUser(data: UpdateUserInput) {
    const updateData: Partial<UpdateUserInput> = {
        name: data.name,
        email: data.email,
    }

    // Add password if change
    if (data.password && data.password.trim() !=="") {
        const saltOrRound = Number(process.env.SALT_ARGUMENT);
        const pass = await bcrypt.hash(data.password, saltOrRound);
        updateData.password = pass;
    }

    return await prisma.user.update({
        where: { id: data.id },
        data: updateData,
    });
}

/**
 * Get user by id
 * @param id 
 * @returns
 */
export async function getUser( id: string) {

    try {
        const userId = parseInt(id);
        if (isNaN(userId)) {
            return null;
        }

        const user = await prisma.user.findUnique({
            where: {
                id : userId
            }
        })

        return user;

    } catch (error) {
        console.error("Error fetching user: ", error);
        return null;
    }
}

/**
 * Delete User
 * @param id
 * @returns
 */
export async function deleteUser ( id: number ) {
    try {
        await prisma.user.delete({
            where: { id }
        });
        return { success : true};

    } catch (error) {
        console.error("Error deleting user:", error);
        return { success : false, error: "The user could not be deleted" };
    }
}




