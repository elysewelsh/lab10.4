import { useContext } from 'react';
import { AuthContext } from '../App';

export default function Admin () {
    const { isAuthenticated } = useContext(AuthContext);

    return (
        <>
        {isAuthenticated?
        <p>"Welcome to the Admin Dashboard"</p>
        :
        <>
        <p>"Yo, I don't know how to re-direct you, but you should go to this link:</p>
        <Link to={"/"}>Home</Link>   
        </>
        }
        </>
    )
}