import { Nivel, useExcedente } from "@/features/tendencia/useQueryExcedente";
import { useDrillStore } from "@/store/drillStore";
import { abreviaTexto } from "@/shared/abreviarTexto";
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
  useTheme,
} from "@mui/material";
import { useEffect } from "react";

interface TableExcedentePropos {
  ano: number;
  mes?: number;
  modo: "mensal" | "anual";
}
export const TableExcedente = ({ ano, mes, modo }: TableExcedentePropos) => {
  const theme = useTheme()
  const { level, grupoId, subgrupoId } = useDrillStore();
  
  const nivel = level as Nivel;

  const { data, isLoading } = useExcedente({
    nivel,
    modo,
    ano,
    mes,
    grupoId,
    subgrupoId,
  });

  const title = level.charAt(0).toLocaleUpperCase()+level.slice(1).toLocaleLowerCase();

  const setExcedentes = useExcedenteStore((state) => state.setExcedentes);

  useEffect(() => {
    if (!isLoading && data) {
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
        p: 2,
        boxShadow: 3,
        borderRadius: 2,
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
        TOP 5 {level.toString().toUpperCase()} EXCENDENTE
      </Typography>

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
              <TableCell>
                <Typography>{title}</Typography>
              </TableCell>
              <TableCell>
                <Typography>Descrição</Typography>
              </TableCell>
              <TableCell align="left">Orçado</TableCell>
              <TableCell align="left">Realizado</TableCell>
              <TableCell align="left">Diferença</TableCell>
              <TableCell align="center">Execução</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((row, index) => (
              <TableRow
                key={index}
                sx={(theme) => ({
                  "& td": {
                    fontSize: "0.9em",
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
                <TableCell>
                  {row?.id_rubrica
                    ? row?.id_rubrica
                    : row?.id_subgrupo
                      ? row?.id_subgrupo
                      : row.id_grupo}
                </TableCell>
                <TableCell>{abreviaTexto(row.descricao)}</TableCell>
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
                <TableCell
                  align="center"
                  sx={{
                    color:
                      row.perc <= 100
                        ? theme.palette.success.main
                        : theme.palette.error.main,
                  }}
                >
                  <>{row.perc <= 100 ? "▼" : "▲"} </>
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
