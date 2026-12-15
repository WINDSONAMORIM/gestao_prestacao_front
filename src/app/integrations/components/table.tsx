"use client";

import { Checkbox, Chip } from "@mui/material";
import { TableResponseApi } from "@/types/apiResponse";

import ErrorIcon from "@mui/icons-material/Error";
import PendingIcon from "@mui/icons-material/Pending";
import DownloadingIcon from "@mui/icons-material/Downloading";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  DataGrid,
  GridRowsProp,
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import { ProcessoMyflux } from "@/clients/myFlux/myFlux.types";

type TableMyProps = TableResponseApi<ProcessoMyflux> & {
  onCheck: (id: string, checked: boolean) => void;
};

const TableMy = ({ headers, data, onCheck }: TableMyProps) => {
  const columns: GridColDef[] = [
    ...headers
      .filter((h) => h && h.trim() !== "")
      .map((h) => ({
        field: h,
        headerName: h,
        width: 200,
      })),
    {
      field: "status",
      headerName: "Status",
      width: 150,
      sortable: false,

      renderCell: (params) => {
        console.log("mytable Params: ",params)
        switch (params.value) {
          case "pendente":
            return (
              <Chip
                icon={<PendingIcon color="disabled" />}
                label="Pendente"
              ></Chip>
            );
          case "baixando":
            return (
              <Chip
                icon={<DownloadingIcon color="warning" />}
                label="Baixando"
              ></Chip>
            );
          case "concluido":
            return (
              <Chip
                icon={<CheckCircleIcon color="success" />}
                label="Concluido"
              ></Chip>
            );
          case "erro":
            return (
              <Chip icon={<ErrorIcon color="error" />} label="Erro"></Chip>
            );
          default:
            return null;
        }
      },
    },
    {
      field: "validaPedido",
      headerName: "Valida Pedido",
      width: 150,
      renderCell: (params) => (params.value ? "Sim" : "Não"),
    },
    {
      field: "validaValor",
      headerName: "Valida Valor",
      width: 150,
      renderCell: (params) => (params.value ? "Sim" : "Não"),
    },
    {
      field: "check",
      headerName: "Selecionar",
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params: GridRenderCellParams<ProcessoMyflux>) => (
        <Checkbox
          checked={Boolean(params.row.check)}
          onChange={(e) => onCheck(params.row.Id, e.target.checked)}
        />
      ),
    },
  ];
  const rows: GridRowsProp = data.map((row) => ({
    ...row,
    id: row.Seq,
    status: row.status ?? "pendente",
    validaPedido: row.validaPedido ?? false,
    validaValor: row.validaValor ?? false,
    check: Boolean(row.check),
  }));
  return (
    <>
      <DataGrid
        columns={columns}
        rows={rows}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 20, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        sx={{
          border: 0,
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "primary.main",
            color: "#fff",
            fontSize: 16,
            fontWeight: "bold",
          },
          "& .MuiDataGrid-columnHeader": {
            backgroundColor: "primary.main",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: "bold",
          },
          "& .MuiDataGrid-sortIcon": {
            color: "primar.main",
          },
          "& .MuiDataGrid-row:nth-of-type(odd)": {
            backgroundColor: "#f5f5f5",
          },
          "& .MuiDataGrid-row:nth-of-type(even)": {
            backgroundColor: "#ffffff",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#dbeafe",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "1px solid #e0e0e0",
          },
        }}
      ></DataGrid>
    </>
  );
};

export default TableMy;
