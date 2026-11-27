import { initDB, closeDB } from "./db.js";
import promptSync from "prompt-sync";
import { userRegistration, userLogin } from "./userController.js";
import {
    allBlog,
    viewYourBlogs,
    searchBlog,
    createBlog,
    updateBlog,
    deleteBlog
} from "./blogController.js";

const prompt = promptSync();

// User Menu
async function userMenu(user) {

    await viewYourBlogs(user.id);

    while (true) {

        console.log("\n===== User Menu =====");
        console.log("1. View Your Blogs");
        console.log("2. Search Blog by ID/Title");
        console.log("3. Create Blog");
        console.log("4. Update Blog");
        console.log("5. Delete Blog");
        console.log("0. Logout");

        const choice = prompt("Select an option: ");

        if (choice === "1") {

            await viewYourBlogs(user.id);

        } else if (choice === "2") {

            const search = prompt("Enter blog ID or title: ");
            await searchBlog(user.id, search);

        } else if (choice === "3") {

            const blogTitle = prompt("Enter blog title: ");
            const blog = prompt("Enter blog content: ");
            const category = prompt("Enter category: ");

            await createBlog(user.id, blogTitle, blog, category);

        } else if (choice === "4") {

            const id = Number(prompt("Enter blog ID: "));
            const blogTitle = prompt("Enter new title: ");
            const blog = prompt("Enter new content: ");
            const category = prompt("Enter new category: ");

            await updateBlog(user.id, id, {
                blogTitle,
                blog,
                category
            });

        } else if (choice === "5") {

            const id = Number(prompt("Enter blog ID: "));
            await deleteBlog(user.id, id);

        } else if (choice === "0") {

            console.log("Logout successful");
            break;

        } else {

            console.log("Invalid option");
        }
    }
}

async function adminMenu() {

    while (true) {

        console.log("\n===== Admin Menu =====");
        console.log("1. View All Users");
        console.log("2. View All Blogs");
        console.log("3. Search Blog by ID/Title");
        console.log("4. Update User");
        console.log("5. Delete User");
        console.log("6. Delete Blog");
        console.log("0. Logout");

        const choice = prompt("Select an option: ");

        if (choice === "1") {

            await allUsers();

        } else if (choice === "2") {

            await allUsersBlog();

        } else if (choice === "3") {

            const search = prompt("Enter blog ID or title: ");
            await adminSearchBlog(search);

        } else if (choice === "4") {

            const id = Number(prompt("Enter user ID: "));
            const status = prompt("Enter status (true/false): ");

            if (status === "true" || status === "false") {
                await updateUser(id, status === "true");
            } else {
                console.log("Invalid status");
            }

        } else if (choice === "5") {

            const id = Number(prompt("Enter user ID: "));
            await deleteUser(id);

        } else if (choice === "6") {

            const id = Number(prompt("Enter blog ID: "));
            await deleteAnyBlog(id);

        } else if (choice === "0") {

            console.log("Logout successful");
            break;

        } else {

            console.log("Invalid option");
        }
    }
}

//DB connection
await initDB();

// Main Menu
while (true) {

    console.log("\n===== Blog Application =====");
    console.log("1. View All Blogs");
    console.log("2. Login");
    console.log("3. Register");
    console.log("0. Exit");

    const choice = prompt("Select an option: ");

    if (choice === "1") {

        await allBlog();

    } else if (choice === "2") {

        const email = prompt("Enter email: ");
        const password = prompt.hide("Enter password: ");

        const user = await userLogin(email, password);

    if (user) {
        console.log("Welcome", user.firstname);

    if (user.role === "admin") 
        {
            await adminMenu();
        } 
        else if (user.role === "user") 
        {
            await userMenu(user);
        }
}
    } else if (choice === "3") {

        const firstname = prompt("Enter first name: ");
        const lastname = prompt("Enter last name: ");
        const email = prompt("Enter email: ");
        const password = prompt.hide("Enter password: ");

        await userRegistration(firstname, lastname, email, password);

    } else if (choice === "0") {

        console.log("Goodbye!");
        break;

    } else {

        console.log("Invalid option");
    }
}

await closeDB();