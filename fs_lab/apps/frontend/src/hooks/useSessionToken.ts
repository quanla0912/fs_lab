import { useAuth } from "@clerk/react";

/**
 * Returns a function that gets the logged-in user's Clerk session token,
 * or throws if there is no logged-in user.
 * The token goes in the Authorization header so the backend knows who
 * the user is and what role they have in their active organization.
 */
export function useSessionToken() {
    // hooks must be called at the top level, so useAuth is called here
    // and the returned function can then be used inside event handlers
    const { getToken, isSignedIn } = useAuth();

    return async function requireSessionToken(): Promise<string> {
        const sessionToken = isSignedIn ? await getToken() : null;
        if (!sessionToken) {
            throw new Error("Not Authorized");
        }
        return sessionToken;
    };
}

export default useSessionToken;
