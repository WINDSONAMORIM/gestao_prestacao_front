import Image from "next/image";
import { z } from "zod";
import { useState } from "react";
import { Client } from "../../../clients/clients";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Box, Button, IconButton, Modal, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ModalProps } from "@mui/material/Modal";

const integrationSchema = z.object({
  username: z.string().min(1, "Username is required").min(3, `O usuário precisa ter pelo menos 3 caracteres`),
  password: z.string().min(1, "Password is required").min(6, `A senha precisa ter pelo menos 6 caracteres`),
});

type IntegrationsFormData = z.infer<typeof integrationSchema>;

interface ModalIntergrationProps {
  open: boolean;
  onClose: () => void;
  handleConection: (data: {
    username: string;
    password: string;
    client: Client;
  }) => void;
  client: Client | null;
  disabled?: boolean;
}

export const ModalIntegrations = ({
  open,
  onClose,
  client,
  handleConection,
  disabled
}: ModalIntergrationProps) => {
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    borderRadius: "20px",
    boxShadow: 24,
    p: 4,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  const [visiblePassword, setVisiblePassword] = useState(true);

  const {register, handleSubmit, formState: { errors, isSubmitting },reset,} = useForm<IntegrationsFormData>({
    resolver: zodResolver(integrationSchema),
    mode: "onBlur",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: IntegrationsFormData) => {
    
    if (!client) return;

    handleConection({
      ...data,
      client,
    });
  };

const handleClose:ModalProps['onClose'] = (event, reason) => {
  if (disabled) return;

  reset();
  onClose();
};

  const handleTogglePassword = () => {
    setVisiblePassword((prev) => !prev);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            ...style,
            opacity: disabled ? 0.4 : 1,
            pointerEvents: disabled ? "none" : "auto",
            transition: "opacity 0.3s ease",
          }}
        >
          <Image
            width={200}
            height={200}
            src={client ? client.image : ""}
            alt="Myflux Logo"
            style={{ display: "block", margin: "0 auto", padding: "2px" }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              padding: "10px",
            }}
          >
            <AccountCircleIcon
              sx={{ marginRight: "20px", marginLeft: "5px" }}
            />
            <TextField
              label="Usuario"
              variant="standard"
              fullWidth
              color={errors.username ? "error" : "primary"}
              {...register("username")}
              error={!!errors.username}
              helperText={errors.username?.message}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              padding: "10px",
            }}
          >
            <IconButton
              onClick={handleTogglePassword}
              sx={{ marginRight: "10px" }}
            >
              {visiblePassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
            <TextField
              label="Senha"
              variant="standard"
              {...register("password")}
              color={errors.password ? "error" : "primary"}
              error={!!errors.password}
              helperText={errors.password?.message}
              fullWidth
              type={visiblePassword ? "password" : "text"}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit(onSubmit);
                }
              }}
            />
          </Box>
          <Button onClick={handleSubmit(onSubmit)}>Conectar</Button>
        </Box>
      </Modal>
    </>
  );
};
