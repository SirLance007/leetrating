import jwt, { Jwt } from 'jsonwebtoken';
import bycrpt from 'bcryptjs'
import { JwtPayload } from '@/types';
import { NextRequest } from 'next/server';
import { decode } from 'punycode';
import { error } from 'console';

// JWT Token
export const generateToken = (userId : number) : string => {
    return jwt.sign({ id : userId } , process.env.JWT_SECRET! , {
        expiresIn : process.env.JWT_EXPIRE || '7d' ,
    });
}

// Verify JWT Token

export const verifyToken = (token : string) : JwtPayload | null => {
    try{
        const decoded = jwt.verify(token , process.env.JWT_SECRET!) as JwtPayload;
        return decoded;
    }catch(err){
        return null;
    }
}

// Hash Password 
export const getUserFromRequest = (request : NextRequest) : JwtPayload | null => {
    try{
        const token = request.cookies.get('token')?.value || request.headers.get('authorization')?.split(' ')[1];
        if(!token) return null;

        const decoded = verifyToken(token);
        return decoded;
    }catch(err){
        return null;
    }
}

// Middleware helper
export const authenticateRequest = (request : NextRequest) : JwtPayload | null => {
    const user = getUserFromRequest(request);
    if(!user){
        throw new Error('Unauthorized');
    }
    return user;
}