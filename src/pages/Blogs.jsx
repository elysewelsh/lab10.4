import posts from "../lib/Posts"
import { Link } from "react-router-dom"

// Create a context (AuthContext) to manage the authentication state.
// The context should provide:
// isAuthenticated: A boolean indicating the user’s login status.
// login(): A function to simulate logging in (sets isAuthenticated to true).
// logout(): A function to simulate logging out (sets isAuthenticated to false).



function Blogs() {

    

    return (
        <div>
            List of blogs
            <ul>
                {posts.map(post => 
                    <Link key={post.slug} to={"/blog/" + post.slug}>
                        <li>{post.title}</li>
                    </Link>
                )}
            </ul>
        </div>
    )
}

export default Blogs