import PortfolioDetail from "../../componentes/PortfolioDetail";

type PortifolioDetailParams = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PortfolioDetailPage({
  params,
}: PortifolioDetailParams) {
  const { id } = await params;

  return <PortfolioDetail id={id} />;
}