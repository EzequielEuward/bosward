export function authErrorMessage(error: unknown, fallback: string): string | null {
    if (!error) return null

    const code = (error as { code?: string }).code
    switch (code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return 'Credenciales inválidas. Verificá tu email y contraseña.'
        case 'auth/email-already-in-use':
            return 'Ese email ya está registrado.'
        case 'auth/weak-password':
            return 'La contraseña debe tener al menos 6 caracteres.'
        case 'auth/invalid-email':
            return 'El email no es válido.'
        case 'auth/too-many-requests':
            return 'Demasiados intentos. Probá de nuevo en unos minutos.'
        case 'auth/popup-closed-by-user':
        case 'auth/cancelled-popup-request':
            return null
        case 'auth/account-exists-with-different-credential':
            return 'Ya existe una cuenta con ese email. Iniciá sesión con tu método original.'
        case 'auth/unauthorized-domain':
            return 'Dominio no autorizado en Firebase Console. Debes agregar bosward.com.ar en los Dominios Autorizados de Firebase.'
        case 'auth/operation-not-allowed':
            return 'El inicio de sesión con Google no está habilitado en Firebase Console.'
        default:
            return (error as { message?: string })?.message || fallback
    }
}
