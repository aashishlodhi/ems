'use client';
import { getLocalStorage } from '@/utils/localStorage';
import React, { createContext, use, useState  } from 'react';
export const AuthContext = createContext();
const AuthProvider = ({children}) => {
  return (
    <div>
        <AuthContext.Provider value={'Aashsih'}>
        {children}
        </AuthContext.Provider>
        </div> 
  )
}

export default AuthProvider