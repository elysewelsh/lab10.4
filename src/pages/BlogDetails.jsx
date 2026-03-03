// This page should display a list of all available blog posts.
// Each item in the list should be a link that navigates to the 
// specific post’s page using its slug (e.g., /blog/my-first-post).

import posts from "../lib/Posts"
import { useParams } from "react-router-dom"

function BlogDetails() {

    const { slug } = useParams()
    console.log(slug)
    const post = posts.find((p) => p.slug == slug);
    console.log(post)

    return (
        <div>
            <h2>Posts</h2>
            {post ?
                <div>
                    {/* <div>Slug id: {post.slug}</div> */}
                    <div>Title: {post.title}</div>
                    <div>Content: {post.content}</div>
                </div> : <h1>"Post not found!!</h1>
            }

        </div>
    )
}

export default BlogDetails