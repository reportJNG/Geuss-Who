export const predictnatloader = async (name: string): Promise<string> => {
  const res = await fetch(`https://api.nationalize.io/?name=${name}`);
  const data = await res.json();
  return data.country[0]?.country_id || "Unknown";
};
