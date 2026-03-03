import { useContext } from "react"
import { AuthContext } from "../App"

function Login() {

    // Step 3: Consume the context
    const { login } = useContext(AuthContext)

    // we don't want to see the button for login... if they're logged in
    // if (isAuthenticated) return null

    return (
        <button onClick={login}>Login</button>
    )
}

export default Login;