import { Link } from 'react-router-dom';

const Unauthorized = () => {
    return (
        <div className="container">
            <h1>403 - Access Denied</h1>
            <p>You do not have permission to access this page.</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
};

export default Unauthorized;
