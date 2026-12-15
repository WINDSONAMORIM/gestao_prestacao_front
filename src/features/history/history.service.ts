import { connection } from "@/service/connection"
import { HistoryResponse } from "./history.type"

export const getHistoryGrupo = async():Promise<HistoryResponse> =>{
    console.log("Service: getHistoryGrupo")
    const response = await connection.get<HistoryResponse>(`/get-history-grupo`)
    console.log("Service: ", response.data)  
    return response.data

}