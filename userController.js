import { User } from "./db.js";
import bcrypt from "bcrypt";

export async function userRegistration(firstname, lastname, email, password) {

    const existing = await User.findOne({ where: { email } });

    if (existing) {
        console.log("User is already registered");
    } else {
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            firstname,
            lastname,
            email,
            password: hashedPassword
        });

        console.log("User registered successfully");
    }
}

export async function userLogin(email, password) {

    const user = await User.findOne({ where: { email } });

    if (!user) {
        console.log("User not found");
        return null;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        console.log("Incorrect password");
        return null;
    }

    if (!user.isActive) {
        console.log("User is deactivated");
        return null;
    }

    console.log("Login successful");
    return user;
}

export async function allUsers() {

    const users = await User.findAll({
        attributes: { exclude: ["password"] }
    });

    console.log(JSON.stringify(users, null, 2));
}

export async function updateUser(id, isActive) {

    const [updated] = await User.update(
        { isActive },
        { where: { id } }
    );

    if (updated) {
        console.log("User status updated successfully");
    } else {
        console.log("No user found or updated");
    }
}

export async function deleteUser(id) {

    const deleted = await User.destroy({
        where: { id }
    });

    if (deleted) {
        console.log("User deleted successfully");
    } else {
        console.log("No user found");
    }
}