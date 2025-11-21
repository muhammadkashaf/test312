import { Amplify } from "aws-amplify";

let configured = false;

const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID ?? "",
      userPoolClientId:
        process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID ?? "",
      loginWith: {
        oauth: {
          domain: "pablo-backend-dev-auth-dev.auth.us-east-1.amazoncognito.com",
          scopes: ["email", "openid", "profile"],
          redirectSignIn: ["http://localhost:3000"],
          redirectSignOut: ["http://localhost:3000"],
          responseType: "code" as const,
        },
      },
    },
  },
};

export const initAmplify = () => {
  if (configured) return;

  Amplify.configure(amplifyConfig);
  configured = true;
};

