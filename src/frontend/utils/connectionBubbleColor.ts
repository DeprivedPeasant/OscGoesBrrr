import {AlertColor} from "@mui/material";

export type ConnectionBubbleStatus = "ok" | "warning" | "error";

// Wong palette: distinguishable under red-green color vision deficiency.
export const connectionBubbleColors = {
    ok: "#56B4E9",
    warning: "#E69F00",
    error: "#D55E00",
} as const;

export function getConnectionBubbleStatus(
    alerts: ReadonlyArray<{severity: AlertColor}>,
): ConnectionBubbleStatus {
    if (alerts.some((alert) => alert.severity === "error")) return "error";
    if (alerts.some((alert) => alert.severity === "warning")) return "warning";
    return "ok";
}
