import { useContext } from "react";
import { QueueContext } from "@/contexts/queueContext";


export function useQueueContext() {
    return useContext(QueueContext);
}