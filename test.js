import { allBlog, createBlog } from "./blogController.js";
import { initDB, closeDB } from "./db.js";
import { userRegistration } from "./userController.js";
import { userLogin } from "./userController.js";
import { viewYourBlogs } from "./blogController.js";
import { searchBlog } from "./blogController.js";
import { updateBlog } from "./blogController.js";
import { deleteBlog } from "./blogController.js";
import { allUsers } from "./userController.js";
import { allUsersBlog } from "./blogController.js";
import { updateUser } from "./userController.js";
import { deleteUser } from "./userController.js";
import { deleteAnyBlog } from "./blogController.js";
import { adminSearchBlog } from "./blogController.js";

await initDB();
//await userRegistration("Rahim", "Hasan", "rahim@gmail.com", "123456");
// await userRegistration("Karim", "Hasan", "karim@gmail.com", "123456");
// await userRegistration("Billal", "Hossen", "billah@gmail.com", "123456");


const user = await userLogin("karim@gmail.com", "123456");

// if (user) {
//     await createBlog(
//         user.id,
//         "Learn Python",
//         "Python is a programming language.",
//         "Programming"
//     );
// }

// if (user) {
//     await viewYourBlogs(user.id);
// }

// if (user) {
// await searchBlog(user.id, "JavaScript");
// await searchBlog(user.id, "1");
// await searchBlog(user.id, "9999");
// }

// if (user) {
//     await updateBlog(user.id, 1, {
//         blogTitle: "Learn TypeScript"
//     });
// }

// if (user) {
//     await deleteBlog(user.id, 3);
// }

// await allBlog();

// if (user && user.role === "admin") {
//     await allUsers();
// }

// if (user && user.role === "admin") {
//     await allUsersBlog();
// }

// if (user && user.role === "admin") {
//     await updateUser(1, false);
// }

//await userRegistration("Test", "User", "test@gmail.com", "123456");

// if (user && user.role === "admin") {
//     await deleteUser(4);
// }

//await deleteUser(10);

// if (user && user.role === "admin") {
//     await deleteAnyBlog(1);
// }

// if (user && user.role === "admin") {
//     await adminSearchBlog("Python");
// }

// await adminSearchBlog("2");



await closeDB();