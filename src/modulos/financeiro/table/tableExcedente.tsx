import {
  UseFinanceiroExcendenteAno,
  UseFinanceiroExcendenteMensal,
} from "@/features/tendencia/use.tendencia";
import { useExcedente } from "@/features/tendencia/useQueryExcedente";
import { useDrillStore } from "@/store/drillStore";
import { useExcedenteStore } from "@/store/excedenteStore";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect } from "react";

interface TableExcedentePropos {
  ano: number;
  mes?: number;
  modo: "mensal" | "consolidado";
}
export const TableExcedente = ({ ano, mes, modo }: TableExcedentePropos) => {
  const {level, grupoId, subgrupoId} = useDrillStore();
  console.log("Excedente: ",level, grupoId, subgrupoId)

      const { data, isLoading } = useExcedente({
        nivel:level, modo, ano, mes, grupoId, subgrupoId})

  const setExcedentes = useExcedenteStore((state) => state.setExcedentes);
  
  useEffect(() => {
    if (!isLoading && data) {
      console.log(data)
      setExcedentes(data);
    }
  }, [data, isLoading, setExcedentes]);

  if (isLoading) {
    return <span>Carregando...</span>;
  }

  return (
    <Paper
      sx={{
        width: "100%",
        height: "100%",
        p: 2,
        boxShadow: 3,
        borderRadius: 2,
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{
          mb: 1,
          fontSize: "0.95rem",
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        TOP 5 GRUPOS EXCENDENTES
      </Typography>

      <TableContainer>
        <Table
          size="small"
          sx={{
            "& .MuiTableCell-root": {
              borderBottom: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>
                <Typography>Grupo</Typography>
              </TableCell>
              <TableCell>
                <Typography>Descrição</Typography>
              </TableCell>
              <TableCell align="left">Orçado</TableCell>
              <TableCell align="left">Realizado</TableCell>
              <TableCell align="left">Diferença</TableCell>
              <TableCell align="center">%</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((row, index) => (
              <TableRow
                key={index}
                sx={(theme) => ({
                  "& td": {
                    fontSize: "1rem",
                  },
                  backgroundColor:
                    index % 2 === 0
                      ? theme.palette.action.hover
                      : theme.palette.background.paper,
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: theme.palette.action.selected,
                  },
                })}
              >
                <TableCell>{row.id_grupo}</TableCell>
                <TableCell>{row.descricao}</TableCell>
                <TableCell>
                  {row.orcado.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>
                <TableCell>
                  {row.realizado.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>
                <TableCell>
                  {row.diferenca.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>
                <TableCell align="center">
                  {row.perc.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  %
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
