import {createContext, useState, useEffect} from 'react';

export const UserContext = createContext();

export const DEFAULT_DEMO_USER = {
    id: 1,
    username: "admin_demo",
    first_name: "Admin",
    last_name: "Demo",
    email: "demo@ashion.com",
    role: "ADMIN",
    scope: ["*"],
    access: "demo_access_token",
    refresh: "demo_refresh_token",
};

function UserContextProvider({children}) {
    const [userData, setUserData] = useState(() => {
        try {
            const data = localStorage.getItem('data');
            return data ? JSON.parse(data) : DEFAULT_DEMO_USER;
        } catch (e) {
            return DEFAULT_DEMO_USER;
        }
    });

    useEffect(() => {
        if (userData) {
            localStorage.setItem('data', JSON.stringify(userData));
        } else {
            localStorage.setItem('data', JSON.stringify(DEFAULT_DEMO_USER));
        }
    }, [userData]);

    const logout = () => {
        localStorage.setItem('data', JSON.stringify(DEFAULT_DEMO_USER));
        setUserData(DEFAULT_DEMO_USER);
        window.location.href = '/';
    };

    return (
        <UserContext.Provider value={{userData: userData || DEFAULT_DEMO_USER, setUserData, logout}}>
            {children}
        </UserContext.Provider>
    );
}

export default UserContextProvider;
