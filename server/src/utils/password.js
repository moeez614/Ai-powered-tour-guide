import bcrypt from "bcryptjs";

const rounds = Number(process.env.BCRYPT_ROUNDS || 12);

export const hashPassword = async (password) => {
    return bcrypt.hash(password, rounds);
};

export const comparePassword = async (password, hash) => {
    return bcrypt.compare(password, hash);
};