"use client";

import { useState, type ChangeEvent } from "react";
import { downloadProcess, previewTable } from "./integrations.myflux.service";
import { ProcessoMyflux } from "./myFlux.types";
import { TableResponseApi } from "@/types/apiResponse";
import { useDownloadEvents } from "./integrations.myflux.useDownLoadEvents";
import { useClientStatus } from "../useClientsStatus";

export const useMyfluxProcesses = () => {
  const [tableData, setTableData] =
    useState<TableResponseApi<ProcessoMyflux> | null>(null);

  const [loadingDownload, setLoadingDownload] = useState(false);

  const { data: connected = false } = useClientStatus("myflux");
  console.log("UseProcess Connected: ", connected)

  useDownloadEvents({ connected, setTableData });
  console.log("UseProcess useDownloadEvents: ",useDownloadEvents({connected,setTableData}));

  const handleCheck = (id: string | number, checked: boolean) => {
    setTableData((previousData) => {
      if (!previousData) return previousData;

      return {
        ...previousData,
        data: previousData.data.map((item) =>
          String(item.Id) === String(id) ? { ...item, check: checked } : item,
        ),
      };
    });
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const result = await previewTable(file);

    setTableData({
      ...result,
      data: result.data.map((item) => ({
        ...item,
        check: true,
      })),
    });
  };

  const downloadSelected = async () => {
    if (!tableData || !connected || loadingDownload) return;

    const processSelected = tableData.data.filter((item) => item.check);

    try {
      setLoadingDownload(true);

      for (const processo of processSelected) {
        const blob = await downloadProcess(processo);

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        try {
          link.href = url;
          link.download = `${processo.Seq}_${processo.Id}.zip`;

          document.body.appendChild(link);
          link.click();
        } finally {
          link.remove();
          URL.revokeObjectURL(url);
        }
      }
    } catch (error) {
      console.error("Erro ao baixar processos:", error);
    } finally {
      setLoadingDownload(false);
    }
  };

  return {
    tableData,
    setTableData,
    loadingDownload,
    handleCheck,
    handleFileChange,
    downloadSelected,
  };
};
