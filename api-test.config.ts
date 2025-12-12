import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

const processENV = process.env.TEST_ENV
const env = processENV || 'prod'
console.log('Test environment is: ' + env)

// Get environment-specific credentials
const getCredentials = () => {
    let email: string | undefined;
    let password: string | undefined;

    if (env === 'prod') {
        email = process.env.PROD_USERNAME;
        password = process.env.PROD_PASSWORD;
    } else if (env === 'qa') {
        email = process.env.QA_USERNAME;
        password = process.env.QA_PASSWORD;
    } else {
        // Default to dev environment
        email = process.env.DEV_USERNAME || process.env.USERNAME;
        password = process.env.DEV_PASSWORD || process.env.PASSWORD;
    }

    if (!email || !password) {
        throw new Error(
            `Missing required environment variables for ${env} environment. ` +
            `Please set ${env === 'prod' ? 'PROD_USERNAME and PROD_PASSWORD' : 
              env === 'qa' ? 'QA_USERNAME and QA_PASSWORD' : 
              'DEV_USERNAME/USERNAME and DEV_PASSWORD/PASSWORD'} in your .env file`
        );
    }

    return { email, password };
}

const { email, password } = getCredentials();

const config = {
    apiUrl: 'https://conduit-api.bondaracademy.com/api',
    userEmail: email,
    userPassword: password
}

export {config}