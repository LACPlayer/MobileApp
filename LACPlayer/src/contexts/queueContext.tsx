import { Episode, Media, Movie, PodcastEpisode, Track } from "@/types/media";
import React, { createContext, useState } from "react";

export type MediaQueue = Movie | Episode | Track | PodcastEpisode;

type QueueContextValues = {
    queue: MediaQueue[],
    setQueue: React.Dispatch<React.SetStateAction<MediaQueue[]>>;
}

export const QueueContext = createContext<QueueContextValues>({
    queue: [],
    setQueue: () => {},
});

export const QueueContextProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [queue, setQueue] = useState<MediaQueue[]>([]);

    return (
        <QueueContext.Provider
            value={{
                queue,
                setQueue,
            }}
        >
            {children}
        </QueueContext.Provider>
    );
}