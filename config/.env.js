import {config} from "dotenv";

// eslint-disable-next-line no-undef
config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

// eslint-disable-next-line no-undef
export const {PORT,DB_URI,NODE_ENV,JWT_SECRET,CLIENT_URL,JWT_EXPIRES_IN} = process.env;