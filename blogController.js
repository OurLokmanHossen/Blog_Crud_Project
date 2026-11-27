import { Blog } from "./db.js";
import { Op } from "sequelize";

export async function createBlog(userId, blogTitle, blog, category) {

    await Blog.create({
        userId,
        blogTitle,
        blog,
        category
    });

    console.log("Blog created successfully");
}

export async function viewYourBlogs(userId) {

    const blogs = await Blog.findAll({ where: { userId } });

    if (blogs.length === 0) {
        console.log("No blogs are found");
    } else {
        blogs.forEach(blog => {
            console.log(blog.blogTitle);
        });
    }
}

export async function searchBlog(userId, search) {

    const blogs = await Blog.findAll({
        where: {
            userId,
            [Op.or]: [
                { id: Number(search) || -1 },
                { blogTitle: { [Op.like]: `%${search}%` } }
            ]
        }
    });

    if (blogs.length === 0) {
        console.log("No blogs are found");
    } else {
        console.log(JSON.stringify(blogs, null, 2));
    }
}

export async function updateBlog(userId, id, updates) {

    const [updated] = await Blog.update(updates, {
        where: { id, userId }
    });

    if (updated) {
        console.log("Blog updated successfully");
    } else {
        console.log("No blog found or updated");
    }
}

export async function deleteBlog(userId, id) {

    const deleted = await Blog.destroy({
        where: { id, userId }
    });

    if (deleted) {
        console.log("Blog deleted successfully");
    } else {
        console.log("No blog found");
    }
}

export async function allBlog() {

    const blogs = await Blog.findAll();

    if (blogs.length === 0) {
        console.log("No blogs are found");
    } else {
        console.log(JSON.stringify(blogs, null, 2));
    }
}

export async function allUsersBlog() {

    const blogs = await Blog.findAll();

    console.log(JSON.stringify(blogs, null, 2));
}

export async function deleteAnyBlog(id) {

    const deleted = await Blog.destroy({
        where: { id }
    });

    if (deleted) {
        console.log("Blog deleted successfully");
    } else {
        console.log("No blog found");
    }
}

export async function adminSearchBlog(search) {

    const blogs = await Blog.findAll({
        where: {
            [Op.or]: [
                { id: Number(search) || -1 },
                { blogTitle: { [Op.like]: `%${search}%` } }
            ]
        }
    });

    if (blogs.length === 0) {
        console.log("No blogs are found");
    } else {
        console.log(JSON.stringify(blogs, null, 2));
    }
}