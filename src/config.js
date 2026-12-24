const config = {
    MAX_ATTACHMENT_SIZE: 5000000,
  s3: {
    REGION: "us-east-1",
    BUCKET: "jahanabi-serverless-stack-uploads",
  },
  apiGateway: {
    REGION: "us-east-1",
    URL: "https://2jfe1i1w57.execute-api.us-east-1.amazonaws.com/dev",
  },
  cognito: {
    REGION: "us-east-1",
    USER_POOL_ID: "us-east-1_h8Y56HIkB",
    APP_CLIENT_ID: "5ar8da9lntclvlt5rhjbo6lo4a",
    IDENTITY_POOL_ID: "us-east-1:163666e5-3099-473f-a981-4b34f63a7688",
  },
};

export default config;