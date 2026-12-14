import { useContext } from "react";
import { MediaCenterContext } from "@/contexts/mediaCenterContext";


export function useMediaCenter() {
    return useContext(MediaCenterContext);
}