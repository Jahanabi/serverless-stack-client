const dev = {
  s3: {
    REGION: "us-east-1",
    BUCKET: "dev-notes-infra-s3-uploads4f6eb0fd-vpdqjd5amtm6",
  },
  apiGateway: {
    REGION: "us-east-1",
    URL: "https://2jfe1i1w57.execute-api.us-east-1.amazonaws.com/dev",
  },
  cognito: {
    REGION: "us-east-1",
    USER_POOL_ID: "us-east-1_j2LEqC0KI",
    APP_CLIENT_ID: "3vokl0ov1kgv606ehk4v9osho2",
    IDENTITY_POOL_ID: "us-east-1:d5b13d39-fbcd-4c8a-bba7-dd8912d1d364",

OAUTH: {
  domain: "notes-app-google-login-jahanabi.auth.us-east-1.amazoncognito.com",
  scope: ["email", "openid", "profile"],
  redirectSignIn: "http://localhost:3000/",
  redirectSignOut: "http://localhost:3000/",
  responseType: "code",
},

  },
};

const prod = {
  s3: {
    REGION: "us-east-1",
    BUCKET: "prod-notes-infra-s3-uploads4f6eb0fd-5i3bgkruh9zb",
  },
  apiGateway: {
    REGION: "us-east-1",
    URL: "https://x8h3qpxen4.execute-api.us-east-1.amazonaws.com/prod",
  },
  cognito: {
    REGION: "us-east-1",
    USER_POOL_ID: "us-east-1_cJtOR7kBf",
    APP_CLIENT_ID: "5244i1mg2jfvvd9ubf5n2oqrqp",
    IDENTITY_POOL_ID: "us-east-1:44001578-e1b9-473d-bd2c-7378fe6fc07d",
    OAUTH: {
  domain: "notes-app-prod-jahanabi.auth.us-east-1.amazoncognito.com",
  scope: ["email", "openid", "profile"],
  redirectSignIn: "https://di5jfiif4byb1.cloudfront.net/",
  redirectSignOut: "https://di5jfiif4byb1.cloudfront.net/",
  responseType: "code",
},
  },
};

const config = {
  MAX_ATTACHMENT_SIZE: 5000000,
  ...(process.env.REACT_APP_STAGE === "prod" ? prod : dev),
};

export default config;
