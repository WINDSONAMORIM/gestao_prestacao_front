"use client";

import { Indicators, SummaryCard, VarianceChart } from "./components";

import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import { useOrcadoModo } from "../../features/orcado/use.orcado";
import { useRealizadoModo } from "../../features/realizado/use.realizado";
import { TableSummryFinancial } from "./components/tables/tableSummaryFinancial";
import { GraficoFinanceiro } from "@/modulos/financeiro/grafico";
import { NavBar } from "./components/navBar";
import { ResumoUI } from "@/features/resumoFinanceiro/financeiro.types";
import { useEffect, useState } from "react";
import { meses } from "@/features/resumoFinanceiro/financeiro.mapper";
import { BreadcrumbsModern } from "@/modulos/financeiro/breadcrumbs";
import { TableExcedente } from "@/app/dashboard/components/tables/tableExcedente";
import { FiltroPeriodo, Mes } from "@/modulos/financeiro/handleTabChange";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import WifiTetheringIcon from "@mui/icons-material/WifiTethering";
import SpeedIcon from "@mui/icons-material/Speed";
import { useValidateSicapConnection } from "../../clients/sicap/integrations.useSicap";
import { useDrillStore } from "@/store/drillStore";
import { TableNotas } from "./components/tables/tableNotas";
import { ModalIntegrations } from "../integrations/components/modalIntegrations";
import { useClientConnection } from "@/clients/useClientConnection";
import { Client, clients } from "@/clients/clients";

const Dashboard = () => {
  const [openSicapModal, setOpenSicapModal] = useState(false);
  const { connect } = useClientConnection();
  const sicapClient = clients.find((client) => client.id === "sicap");
  const [grupoSelecionado, setGrupoSelecionado] = useState<ResumoUI | null>(
    null,
  );
  const [subGrupoSelecionado, setSubGrupoSelecionado] =
    useState<ResumoUI | null>(null);
  const [modo, setModo] = useState<"anual" | "mensal">("anual");
  const [mesSelecionado, setMesSelecionado] = useState<Mes | null>(null);
  const [anoSelecionado, setAnoSelecionado] = useState<number>(2026);

  const realizadoTotal = useRealizadoModo(
    modo,
    anoSelecionado,
    mesSelecionado?.value ?? 0,
  );
  const orcadoTotal = useOrcadoModo(
    modo,
    anoSelecionado,
    mesSelecionado?.value ?? 0,
  );

  const getTitulo = () => {
    const isTendencia = true;

    if (isTendencia) return "Tendência Anual";
    if (modo === "anual") return "Análise Anual";
    if (modo === "mensal")  return "Análise Mensal";
    
    return "";
  };

  const { connected: sicapConnected, validate: validateSicap } =
    useValidateSicapConnection();

  useEffect(() => {
    validateSicap();
  }, [validateSicap]);

  const handleSicapConnection = async ({
    username,
    password,
    client,
  }: {
    username: string;
    password: string;
    client: Client;
  }) => {
    const connected = await connect({
      username,
      password,
      client,
    });

    if (connected) {
      setOpenSicapModal(false);
      await validateSicap();
    }
  };

  const { level } = useDrillStore();
  const theme = useTheme();

  return (
    <>
      <NavBar />
      <Grid container spacing={4} padding={2} alignItems="stretch">
        <Grid size={{ xs: 12, md: 3 }}>
          <SummaryCard
            title="Total Orçado"
            callback={orcadoTotal}
            backgroundColor={theme.palette.orcado.main}
            icon={<AttachMoneyIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <SummaryCard
            title="Total Realizado"
            callback={realizadoTotal}
            backgroundColor={theme.palette.realizado.main}
            icon={<WifiTetheringIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <VarianceChart
            orcado={orcadoTotal.value || 0}
            executado={realizadoTotal.value || 0}
            icon={<SpeedIcon />}
            backgroundColor={theme.palette.primary.main}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <FiltroPeriodo
            modo={modo}
            setModo={setModo}
            anoSelecionado={anoSelecionado}
            setAnoSelecionado={setAnoSelecionado}
            mesSelecionado={mesSelecionado}
            setMesSelecionado={setMesSelecionado}
            meses={meses}
          />
        </Grid>
      </Grid>

      <Grid container spacing={1} paddingLeft={4}>
        <BreadcrumbsModern />
      </Grid>

      <Grid container spacing={4} padding={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            sx={{
              width: "100%",
              p: 2,
              height: 400,
              boxShadow: 3,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="h6">{getTitulo()}</Typography>

              {grupoSelecionado && (
                <>
                  <Typography
                    variant="h6"
                    onClick={() => setSubGrupoSelecionado(null)}
                  >
                    {`${grupoSelecionado?.descricao}`}
                  </Typography>
                </>
              )}
              <Chip
                label={mesSelecionado ? mesSelecionado.label : anoSelecionado}
                color="primary"
                sx={{ flexShrink: 0 }}
              />
            </Box> */}

            <GraficoFinanceiro
              ano={anoSelecionado}
              mes={mesSelecionado?.value ?? 0}
              modo={modo}
            />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            sx={{
              width: "100%",
              p: 2,
              height: 400,
              boxShadow: 3,
              borderRadius: 2,
              display: "flex",
            }}
          >
            <Indicators />
          </Paper>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        sx={{
          m: 2,
          alignItems: "stretch",
          width: "calc(100% - 32px)",
        }}
      >
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex" }}>
          <TableExcedente
            modo={modo}
            ano={anoSelecionado}
            mes={mesSelecionado?.value ?? 0}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: "flex" }}>
          {level === "notas" ? (
            sicapConnected ? (
              <TableNotas
                modo={modo}
                anoSelecionado={anoSelecionado}
                mesSelecionado={
                  modo === "anual" ? null : (mesSelecionado?.value ?? null)
                }
              />
            ) : (
              <Paper
                sx={{
                  width: "100%",
                  p: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Alert
                  severity="warning"
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      onClick={() => setOpenSicapModal(true)}
                    >
                      Conectar
                    </Button>
                  }
                >
                  <AlertTitle>SICAP desconectado</AlertTitle>
                  Conecte-se ao SICAP para consultar as notas.
                </Alert>
              </Paper>
            )
          ) : (
            <TableSummryFinancial
              modo={modo}
              anoSelecionado={anoSelecionado}
              mesSelecionado={mesSelecionado?.value ? mesSelecionado.value : 1}
            />
          )}
        </Grid>
      </Grid>
      <ModalIntegrations
        open={openSicapModal}
        onClose={() => setOpenSicapModal(false)}
        handleConection={handleSicapConnection}
        client={sicapClient ?? null}
      />
    </>
  );
};

export default Dashboard;
