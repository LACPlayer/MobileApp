import { request } from "./api";
import * as SecureStore from "expo-secure-store";

export async function addDevice(invitationToken: string) {
    const result = await request("addDevice", {
        requiresAuth: false,
        params: {
            token: invitationToken
        }
    });

    if (result.authToken) {
        await SecureStore.setItemAsync("authToken", result.authToken);
    }
    return result;
}
export async function removeDevice() {
    const result = await request("removeDevice");

    if (result.code === 200) {
        await SecureStore.deleteItemAsync("authToken");
    }
    return result;
}