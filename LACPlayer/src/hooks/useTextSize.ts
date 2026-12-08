import { useContext } from "react";
import { TextContext } from "@/contexts/TextSizeContext";


export function useTextContext() {
    return useContext(TextContext);
}