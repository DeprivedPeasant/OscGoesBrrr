import React from "react";
import {Box} from "@mui/material";
import {connectionBubbleColors, ConnectionBubbleStatus} from "../../utils/connectionBubbleColor";

interface Props {
    status: ConnectionBubbleStatus;
}

const labels: Record<ConnectionBubbleStatus, string> = {
    ok: "Connected",
    warning: "Warning",
    error: "Disconnected",
};

export default function ConnectionBubble({status}: Props) {
    const isWarning = status === "warning";
    return (
        <Box
            role="img"
            aria-label={labels[status]}
            title={labels[status]}
            sx={{
                width: isWarning ? 8 : 10,
                height: isWarning ? 8 : 10,
                bgcolor: connectionBubbleColors[status],
                borderRadius: status === "ok" ? "50%" : "2px",
                transform: isWarning ? "rotate(45deg)" : undefined,
                flexShrink: 0,
            }}
        />
    );
}
