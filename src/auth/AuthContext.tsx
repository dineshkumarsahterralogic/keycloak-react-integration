import React, { createContext, useEffect, useState } from "react";
import Keycloak from "keycloak-js";
import KeycloakConfig from "./Keycloak";


interface AuthContextType {
  keycloak: Keycloak | null;
  authenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  keycloak: null,
  authenticated: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [kc, setKc] = useState<Keycloak | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    KeycloakConfig.init({
      onLoad: "login-required",
      checkLoginIframe: false,
    })
      .then((auth) => {
        setKc(KeycloakConfig);
        setAuthenticated(auth);

        // token refresh
        setInterval(() => {
          KeycloakConfig.updateToken(70).catch(() => KeycloakConfig.logout());
        }, 60000);
      });
  }, []);

  return (
    <AuthContext.Provider value={{ keycloak: kc, authenticated }}>
      {children}
    </AuthContext.Provider>
  );
};