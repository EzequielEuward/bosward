import {
    browserLocalPersistence,
    browserSessionPersistence,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    setPersistence,
    signInWithEmailAndPassword,
    signInWithPopup,
    updateProfile,
} from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { apiClient } from '@/lib/axios'
import type { LoginRequest, RegisterRequest, User } from '@/types/auth'

export async function getMeApi(): Promise<User> {
    const response = await apiClient.get<User>('/auth/me')
    return response.data
}

export async function loginApi(data: LoginRequest, remember = true): Promise<User> {
    await setPersistence(
        auth,
        remember ? browserLocalPersistence : browserSessionPersistence,
    )
    await signInWithEmailAndPassword(auth, data.email, data.password)
    return getMeApi()
}

export async function loginWithGoogleApi(): Promise<User> {
    try {
        await signInWithPopup(auth, new GoogleAuthProvider())
    } catch (err) {
        console.error('[Firebase Auth] Error signing in with Google:', err)
        throw err
    }
    return getMeApi()
}

export async function registerApi(data: RegisterRequest): Promise<User> {
    const credential = await createUserWithEmailAndPassword(auth, data.email, data.password)
    await updateProfile(credential.user, { displayName: data.name })
    await credential.user.getIdToken(true)
    return getMeApi()
}
