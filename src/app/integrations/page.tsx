"use client";
import {
  Box,
  Button,
  Divider,
  Grid,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { useState } from "react";

import TableMy from "./components/table";
import { CardIntegrations } from "./components/cardIntegrations";
import { Client, clients } from "../../clients/clients";
import { ModalIntegrations } from "./components/modalIntegrations";
import { useClientConnection } from "@/clients/useClientConnection";
import { useMyfluxProcesses } from "@/clients/myFlux/useMyfluxProcesses";
import { useClientStatus } from "@/clients/useClientsStatus";

const IntegrationsPage = () => {
  const {
    tableData,
    loadingDownload,
    handleCheck,
    handleFileChange,
    downloadSelected,
  } = useMyfluxProcesses();
  const [open, setOpen] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const { connect } = useClientConnection();

  const { data: myfluxConnected = false, isPending: isMyfluxPending, isFetching: isMyfluxFetching } = useClientStatus("myflux");

  const { data: sicapConnected = false, isPending: isSicapPending, isFetching: isSicapFetching } = useClientStatus("sicap");

  const isPending = isMyfluxPending || isSicapPending;
  const isFetching = isMyfluxFetching || isSicapFetching;
  const isLoading = isPending || isFetching;

  const connections = {
    myflux: { connected: myfluxConnected },
    sicap: { connected: sicapConnected },
  };

  const handleClose = () => setOpen(false);

  const handleClient = (client: Client) => {
    console.log("handleClient", client.name);
    setSelectedClient(client);
    setOpen(true);
  };

  const handleConnection = async (data: {
    username: string;
    password: string;
    client: Client;
  }) => {
    const connected = await connect(data);
    console.log("handleConnection", connected.data.connected);
    if (connected.success) {
      setOpen(false);
    } else if (!connected.data.connected) {
        console.log("Erro ao conectar com o cliente. Verifique suas credenciais e tente novamente.");
        setOpenAlert(true);
    }
  };

  console.log({
    myflux: {
      pending: isMyfluxPending,
      fetching: isMyfluxFetching,
    },
    sicap: {
      pending: isSicapPending,
      fetching: isSicapFetching,
    },
  });

  return (
    <>
      <Box>
        <Typography variant="h4" textAlign={"center"}>
          Integrações
        </Typography>
        <Typography variant="h6" textAlign={"center"}>
          Conecte-se aos sistemas externos do portal
        </Typography>
       
          <Grid container m={2} spacing={2}>
            {clients.map((c) => {
              const connection = connections[c.id];
              return (
                <Grid key={c.id} size={{ xs: 12, md: 3 }}>
                  <CardIntegrations
                    connected={connection.connected}
                    onOpen={() => handleClient(c)}
                    client={c.name}
                    description={c.description}
                    image={c.image}
                  />
                </Grid>
              );
            })}
          </Grid>
       
      </Box>
      <Divider sx={{ my: 4 }} />
      {connections.myflux?.connected ? (
        <Paper
          elevation={3}
          sx={{
            p: 4,
            m: 2,
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          <UploadFileIcon sx={{ fontSize: 50 }} />
          <Typography variant="h6">Upload da Planilha</Typography>
          <Typography color="text.secondary">
            Selecione o arquivo XLSX para processar
          </Typography>
          <Button
            disabled={tableData ? true : false}
            variant="contained"
            component="label"
            sx={{
              borderRadius: 4,
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: 3,
              margin: 2,
            }}
          >
            Selecionar Arquivo
            <input
              hidden
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
            />
          </Button>
          <Button
            disabled={!tableData || loadingDownload}
            variant="contained"
            component="label"
            onClick={downloadSelected}
            sx={{
              borderRadius: 4,
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: 3,
              margin: 2,
            }}
          >
            {loadingDownload ? "Preparando download..." : "Download Arquivos"}
          </Button>
        </Paper>
      ) : null}
      <ModalIntegrations
        open={open}
        onClose={handleClose}
        handleConection={handleConnection}
        client={selectedClient}
        disabled={openAlert}
      />

      {tableData && (
        <Box m={4} display="flex" justifyContent="center">
          <Paper
            elevation={3}
            sx={{
              width: "100%",
              maxWidth: 1000,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <TableMy
              headers={tableData.headers}
              data={tableData.data}
              onCheck={handleCheck}
            />
          </Paper>
        </Box>
      )}
      <Backdrop
        open={openAlert}
        sx={{
          zIndex: (theme) => theme.zIndex.modal + 1,
          backgroundColor: "rgba(0, 0, 0, 0.65)",
        }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setOpenAlert(false)}
          sx={{
            width: "90%",
            maxWidth: 450,
          }}
        >
          Erro ao conectar com o cliente. Verifique suas credenciais e tente
          novamente.
        </Alert>
      </Backdrop>
      <Backdrop
        open={isLoading}
        sx={{
          color: "#fff",
          backgroundColor: "rgba(0, 0, 0, 0.65)",
          zIndex: (theme) => theme.zIndex.modal + 1,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <CircularProgress color="inherit" />
        <Typography>Verificando conexões...</Typography>
      </Backdrop>
    </>
  );
};

export default IntegrationsPage;
