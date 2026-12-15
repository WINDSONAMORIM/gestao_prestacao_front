import { useQuery } from "@tanstack/react-query";
import { getHistoryGrupo } from "./history.service";
import { HistoryItem, HistoryResponse } from "./history.type";

export const useHistory = () => {
    const {data, isLoading} = useQuery<HistoryResponse>({
        queryKey: ["history"],
        queryFn: getHistoryGrupo,
    });
    return {
        value: data,
        loading: isLoading,
    }
}