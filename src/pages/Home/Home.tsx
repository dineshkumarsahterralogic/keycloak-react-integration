import React, { useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";

const Home: React.FC = () => {
    const { keycloak, authenticated } = useContext(AuthContext);

    if (!authenticated) return <div>Loading...</div>;
   

    return (
        <div>
            <p className=" p-5 text-2xl">
                Welcome {keycloak?.tokenParsed?.preferred_username}
            </p>

            <button onClick={() => keycloak?.logout()}>
                Logout
            </button>
        </div>
    );
};

export default Home;