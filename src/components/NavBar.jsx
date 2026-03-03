import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';

export default function NavBar () {

    const {isAuthenticated, logout } = useContext(AuthContext);

    return (
        <div>
            {isAuthenticated?
                <div>
                    <button onClick={logout}>LogOut</button> 
                    <Link to={"/admin"}>Admin</Link>
                </div>
                :
                <Link to={"/login"}>Login</Link>   
            }         
        </div>
    )
}