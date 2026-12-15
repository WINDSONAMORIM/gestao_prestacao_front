"use client";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { ResumoUI } from "@/features/resumoFinanceiro/financeiro.types";
import { useDrillStore } from "@/store/drillStore";
import { useFinanceiroResumo } from "@/features/resumoFinanceiro/financeiro.query";
import { abreviaTexto } from "@/shared/abreviarTexto";
import { useClientsStore } from "@/store/loginStore";

interface Props {
  modo: "mensal" | "anual";
  anoSelecionado: number;
  mesSelecionado: number;
}

export const TableSummryFinancial = ({
  modo,
  anoSelecionado,
  mesSelecionado,
}: Props) => {
  const {
    level,
    grupoId,
    subgrupoId,
    rubricaId,
    drillDownGrupo,
    drillDownSubgrupo,
    drillDownRubrica,
  } = useDrillStore();

  const sicapConnected = useClientsStore(
    (state) => state.clients.sicap.connected,
  );

  const { data: rows = [], isLoading } = useFinanceiroResumo({
    nivel: level,
    modo,
    ano: anoSelecionado,
    mes: mesSelecionado,
    grupoId,
    subgrupoId,
    rubricaId,
  });

  const handleRowClick = (row: ResumoUI) => {
    switch (level) {
      case "grupo":
        return drillDownGrupo(row.id_grupo!, row.descricao);

      case "subgrupo":
        return drillDownSubgrupo(row.id_subgrupo!, row.descricao);

      case "rubrica":
        drillDownRubrica(row.id_rubrica!, row.descricao);
        console.log("notas: ", row.id_rubrica);
        break;
    }
  };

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
              <TableCell>Descrição</TableCell>
              <TableCell align="left">Orçado</TableCell>
              <TableCell align="left">
                {sicapConnected ? "Websaass" : "Realizado"}
              </TableCell>
              {sicapConnected && <TableCell align="left">Sicap</TableCell>}
              <TableCell align="center">Variação</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={
                  level === "grupo"
                    ? `g-${row.id_grupo}`
                    : level === "subgrupo"
                      ? `sg-${row.id_subgrupo}`
                      : `r-${row.id_rubrica}`
                }
                onClick={
                  level !== "notas" ? () => handleRowClick(row) : undefined
                }
                sx={(theme) => ({
                  "& td": {
                    fontSize: "0.7rem",
                  },
                  backgroundColor:
                    index % 2 === 0
                      ? theme.palette.action.hover
                      : theme.palette.background.paper,
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: theme.palette.action.selected,
                    cursor: level !== "rubrica" ? "pointer" : "default",
                  },
                })}
              >
                <TableCell>{abreviaTexto(row.descricao)}</TableCell>

                <TableCell align="left">
                  {row.orcado.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>

                <TableCell align="left">
                  {row.realizadoWebsass.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableCell>
                {sicapConnected && (
                  <TableCell align="left">
                    {row.realizadoSicap != null
                      ? row.realizadoSicap.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })
                      : "-"}
                  </TableCell>
                )}

                <TableCell align="center" sx={{ color: row.ui?.color }}>
                  {row.ui?.icon}{" "}
                  {Math.abs(row.variacao).toLocaleString("pt-BR", {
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
