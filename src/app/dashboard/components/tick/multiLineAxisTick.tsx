import { abreviaTexto } from "@/shared/abreviarTexto";

export const MultiLineAxisTick = ({x = 0, y = 0, payload}: {
  x?: number;
  y?: number;
  payload?: {
    value?: string | number;
  };
}) => {
  const text = String(payload?.value ?? "");
  const textShort = abreviaTexto(text);
  const words = textShort.split(" ");

  const lines: string[] = [];
  let currentLine = "";

  words.forEach((word) => {
    const novaLinha = currentLine ? `${currentLine} ${word}` : word;

    if (novaLinha.length <= 18) {
      currentLine = novaLinha;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }

      currentLine = word;
    }
  });

  if (currentLine) {
    lines.push(currentLine);
  }
  return (
    <g>
      <text x={x} y={y} textAnchor="middle" fill="#666" fontSize={10}>
        {lines.map((line, index) => (
          <tspan key={`${line}-${index}`} x={x} dy={16}>
            {line.trim()}
          </tspan>
        ))}
      </text>
    </g>
  );
};