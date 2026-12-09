import React, { createContext, useState } from "react";


type TextContextValues = {
    size: number,
    setSize: React.Dispatch<React.SetStateAction<number>>;
}

export const TextContext = createContext<TextContextValues>({
    size: 1,
    setSize: () => {},
});

export const TextContextProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [size, setSize] = useState<number>(1);

    return (
        <TextContext.Provider
            value={{
                size,
                setSize,
            }}
        >
            {children}
        </TextContext.Provider>
    );
}