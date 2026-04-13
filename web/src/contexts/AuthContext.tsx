import { createContext } from "react"
import { useState, useEffect } from "react"
import { api } from "../services/api"

type AuthContext = {
    isLoading: boolean
    session: null | UserAPIResponse
    save: (data: UserAPIResponse) => void
    remove: () => void
}

const LOCAL_SOTRAGE_KEY = "@refund"

export const AuthContext = createContext({} as AuthContext)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [session, setSession] = useState<null | UserAPIResponse>(null)
    const [isLoading, setIsLoading] = useState(true)
function save(data: UserAPIResponse) {
    localStorage.setItem(`${LOCAL_SOTRAGE_KEY}:user`, JSON.stringify(data.user))
    localStorage.setItem(`${LOCAL_SOTRAGE_KEY}:token`, data.token)

    api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`

    setSession(data)
}
    function remove(){
        setSession(null)
        localStorage.removeItem(`${LOCAL_SOTRAGE_KEY}:user`)
        localStorage.removeItem(`${LOCAL_SOTRAGE_KEY}:token`)

        window.location.assign("/")
    }

    function loadUser(){
        const user = localStorage.getItem(`${LOCAL_SOTRAGE_KEY}:user`)
        const token = localStorage.getItem(`${LOCAL_SOTRAGE_KEY}:token`)

        if(token && user){
            api.defaults.headers.common["Authorization"] = `Bearer ${token}`
            setSession({
                token,
                user: JSON.parse(user)
            })
        }
        setIsLoading(false)
    }

    useEffect(() => {
        loadUser()
    }, [])

    return(
        <AuthContext.Provider value={{ session, save, isLoading, remove }}>
            {children}
        </AuthContext.Provider>
    )
}