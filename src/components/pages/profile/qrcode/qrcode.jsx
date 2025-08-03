"use client";

import React, { useEffect, useState } from "react";
import { Box, IconButton, Modal, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useProfileStore } from "@/store/pages/profile/profile/store-profile";
import { QRCodeCanvas } from "qrcode.react";

export default function QrCodeModal({ open, onClose }) {
  const { info } = useProfileStore();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const qrValue = info
    ? `https://clone-instagram-tau.vercel.app/profile/${encodeURIComponent(info.id)}`
    : "";

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
          outline: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 280,
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{ alignSelf: "flex-end", mb: 1 }}
          aria-label="Закрыть"
        >
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
          Ваш QR-код
        </Typography>
        {isClient && qrValue ? (
          <QRCodeCanvas value={qrValue} size={200} />
        ) : (
          <Typography color="text.secondary">Загрузка...</Typography>
        )}
      </Box>
    </Modal>
  );
}
