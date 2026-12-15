import { DocumentosSicap } from "@/clients/sicap/sicap.types";
import { useTheme } from "@mui/material";
import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TooltipInvoice } from "../tooltip/tooltipInvoice";

const MAX_LABEL_LENGTH = 12;
const CONNECTORS = new Set(["E", "DE", "DA", "DO", "DAS", "DOS", "-"]);

const truncateAtSpace = (label: unknown): string => {
  if (typeof label !== "string" || label.length <= MAX_LABEL_LENGTH) {
    return typeof label === "string" ? label : "";
  }

  const cut = label.slice(0, MAX_LABEL_LENGTH);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace === -1) return label;

  let result = cut.slice(0, lastSpace);

  const lastWordStart = result.lastIndexOf(" ") + 1;
  const lastWord = result.slice(lastWordStart);
  if (CONNECTORS.has(lastWord.toUpperCase()) && lastWordStart > 0) {
    result = result.slice(0, lastWordStart - 1);
  }

  return result;
};

export const ChartInvoice = ({ data }: { data: DocumentosSicap []}) => {
  const theme = useTheme();
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis
          dataKey="Fornecedor"
          tick={false}
          axisLine={false}
          tickLine={false}
        />
        <YAxis />
        <Tooltip content={<TooltipInvoice />}/>
        <Bar dataKey={"Valor"} fill={theme.palette.primary.main}>
        <LabelList
          dataKey="Fornecedor"
          position="top"
          angle={-45}
          textAnchor="start"
          formatter={truncateAtSpace}
          style={{ fontSize: 10, fill: theme.palette.primary.main }}
        />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};