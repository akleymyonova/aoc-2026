export function parseTxtFile(content) {
  const lines = content.split('\n');
  const parsedData = lines.map(line => line.trim());
  return parsedData;
}