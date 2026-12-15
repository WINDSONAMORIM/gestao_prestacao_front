"use client";

import { useSicap } from "@/clients/sicap/sicap.query";
import { DocumentosSicap } from "@/clients/sicap/sicap.types";
import { useDrillStore } from "@/store/drillStore";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

interface Props {
  modo: "mensal" | "anual";
  anoSelecionado: number;
  mesSelecionado: number|null;
}

export const TableNotas = ({ modo, anoSelecionado, mesSelecionado }: Props) => {
  const { rubricaId } = useDrillStore();

  console.log("TableNotas params:", {
    modo,
    anoSelecionado,
    mesSelecionado,
    rubricaId,
  });

  const { data: response } = useSicap(
    modo,
    anoSelecionado,
    mesSelecionado,
    rubricaId,
  );
  
  console.log("TableNotas Response:",response?.data);
  const rows: DocumentosSicap[] = response?.data ?? [];
  return (
    <Paper
      sx={{
        width: "100%",
        p: 2,
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <TableContainer>
        <Table
          size="small"
          sx={{
            "& .MuiTableCell-root": {
              py: 0.3,
              px: 1,
              borderBottom: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Nota</TableCell>
              <TableCell align="left">Fornecedor</TableCell>
              <TableCell align="left">Valor</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row: DocumentosSicap, index) => (
              <TableRow
                key={row.Id}
                sx={(theme) => ({
                  "& td": { fontSize: "0.7rem" },
                  backgroundColor:
                    index % 2 === 0
                      ? theme.palette.action.hover
                      : theme.palette.background.paper,
                  transition: "0.2s",
                  "&:hover": { backgroundColor: theme.palette.action.selected },
                })}
              >
                <TableCell>{row.NFDoc}</TableCell>
                <TableCell align="left">{row.Fornecedor}</TableCell>
                <TableCell align="left">
                  {row.Valor.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
