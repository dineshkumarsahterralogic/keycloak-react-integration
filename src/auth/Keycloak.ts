import Keycloak from "keycloak-js";

const KeycloakConfig = new Keycloak({
  url: "http://localhost:8080",
  realm: "my-realms",
  clientId: "react-client",
});

export default KeycloakConfig;