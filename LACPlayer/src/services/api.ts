import * as SecureStore from "expo-secure-store";

const SERVER_IP = process.env.EXPO_PUBLIC_SERVER_IP;
const SERVER_PORT = process.env.EXPO_PUBLIC_SERVER_PORT;

if (!SERVER_IP || !SERVER_PORT) {
    throw new Error("Configuration du serveur manquante dans le fichier .env");
}

const SERVER_URL = `http://${SERVER_IP}:${SERVER_PORT}`;

async function getAuthToken(): Promise<string | null> {
    return await SecureStore.getItemAsync("authToken");
}

type RequestOptions = {
    requiresAuth?: boolean;
    params?: Record<string, string | number>;
};

export async function request(
    endpoint: string,
    options: RequestOptions = {}
): Promise<any> {
    const { requiresAuth = true, params = {} } = options;
    const queryParams = new URLSearchParams(
        Object.fromEntries(
            Object.entries(params).map(([key, value]) => [key, String(value)])
        )
    );

    if (requiresAuth) {
        const token = await getAuthToken();

        if (!token) {
            throw new Error("Aucun appareil n'est appairé au serveur.");
        }
        queryParams.set("token", token);
    }

    const response = await fetch(
        `${SERVER_URL}/${endpoint}?${queryParams.toString()}`
    );

    if (!response.ok) {
        throw new Error(`Erreur serveur : ${response.status}`);
    }
    return await response.json();
}
