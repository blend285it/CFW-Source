import React, { useEffect } from 'react';
import { useAuth } from "../lib/hooks/useAuth";
import { useNavigate } from 'react-router-dom';

function Logout() {
    const { loggedOut } = useAuth();
    const navigate = useNavigate();

    const Init = async () => {
        await loggedOut();
        navigate("/login", { replace: true });
    }

    useEffect(() => {
        Init();
    }, [])

    return (
        <div>Logout</div>
    )
}

export default Logout