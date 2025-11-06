import { compare, genSalt, hash } from "bcrypt"

export async function passwordHashing(password, saltCount = 10){
    const salt = await genSalt(saltCount);
    const hashPassword = await hash(password, salt);
    return hashPassword;
}

export async function passwordCompare(actualPassword, newPassword) {
    return compare(newPassword, actualPassword);
}