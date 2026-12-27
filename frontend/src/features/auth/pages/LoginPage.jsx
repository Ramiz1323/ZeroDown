import { useEffect } from 'react'
import LoginForm from '../components/LoginForm'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuthError, login } from '../auth.slice';

const LoginPage = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {user, status, error} = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(clearAuthError());
    }, [dispatch]);

    useEffect(() => {
        if(user){
            navigate('/courses');
        }
    }, [user, navigate]);

    function handleLogin(credentials){
        dispatch(login(credentials));
    }

  return (
    <section>
        <h2>Login</h2>
        <LoginForm 
        onSubmit={handleLogin}
        error={error}
        loading={status === 'loading'}
        />
        <p>
            New Student? <Link to="/register">Create an account</Link>
        </p>
    </section>
  )
}

export default LoginPage