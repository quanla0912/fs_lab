/**
 * Turns a failed API response into an Error with the backend's message.
 * The backend sends errors in two shapes:
 * - errorHandler:    { error: { message, code } }  (401, 403, 404, 409 ...)
 * - validateRequest: { error: "Validation error: ..." }  (400)
 */
export async function readApiError(res: Response, fallback: string): Promise<Error> {
    const json = await res.json().catch(() => null);
    const message = typeof json?.error === "string" ? json.error : json?.error?.message;
    return new Error(message ?? fallback);
}

export default readApiError;
