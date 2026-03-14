import { useState, useContext, createContext} from 'react'

//Create the context
const AuthContext = createContext();   

const AuthProvider = ({children}) => {
    const [isLoggedIn, setIsLoggedIn] = useState(
       !! localStorage.getItem('accessToken') 
    )

    const login = () => {
        setIsLoggedIn(true)
    }
  return (
    <AuthContext.Provider value={{isLoggedIn, setIsLoggedIn}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
export { AuthContext };