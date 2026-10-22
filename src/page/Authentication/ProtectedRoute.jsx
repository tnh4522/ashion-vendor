import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext, DEFAULT_DEMO_USER } from '../../context/UserContext.jsx';
import {hasAllPermissions, hasAnyPermission} from "../../constant/permissions.js";

function ProtectedRoute({ children, requiredPermissions, requireAll = false }) {
    const { userData } = useContext(UserContext);
    const currentUser = userData || DEFAULT_DEMO_USER;

    if (!currentUser) {
        return children;
    }

    if (requiredPermissions && requiredPermissions.length > 0 && currentUser.role !== 'ADMIN') {
        if (requireAll) {
            if (!hasAllPermissions(currentUser.scope || [], requiredPermissions)) {
                return <Navigate to="/unauthorized" replace />;
            }
        } else {
            if (!hasAnyPermission(currentUser.scope || [], requiredPermissions)) {
                return <Navigate to="/unauthorized" replace />;
            }
        }
    }

    return children;
}

export default ProtectedRoute;
