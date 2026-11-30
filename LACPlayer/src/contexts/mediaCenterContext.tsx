import React, { createContext, useState } from "react";
import { MediaCenter } from "@/types/mediaCenter";

type MediaCenterContextValues = {
    center: MediaCenter | null,
    token: string | null,
    setCenter: React.Dispatch<React.SetStateAction<MediaCenter | null>>;
    setToken: React.Dispatch<React.SetStateAction<string | null>>;
}

export const MediaCenterContext = createContext<MediaCenterContextValues>({
    center: null,
    token: null,
    setCenter: () => {},
    setToken: () => {},
});

export const MediaCenterProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [center, setCenter] = useState<MediaCenter | null>(null);
    const [token, setToken] = useState<string | null>(null);

    return (
        <MediaCenterContext.Provider
            value={{
                center,
                token,
                setCenter,
                setToken,
            }}
        >
            {children}
        </MediaCenterContext.Provider>
    );
}