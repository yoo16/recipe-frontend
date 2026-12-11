import { Link, useLocation, useParams } from "react-router-dom";
import { useRecipe } from "../hooks/useRecipe";
import RecipeDetail from "../components/RecipeDetail";
import StateMessage from "../components/StateMessage";
import LoadingModal from "../components/LoadingModal";
import { useMinDuration } from "../hooks/useMinDuration";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { status, data, retry } = useRecipe(id);
  const showLoading = useMinDuration(status === "loading");
  const back = `/recipes${state?.from ?? ""}`;

  return (
    <>
      <Link className="recipe-detail__back" to={back}>← 一覧に戻る</Link>
      <LoadingModal visible={showLoading} />
      {status === "error" && <StateMessage kind="error" onRetry={retry} />}
      {status === "notfound" && <StateMessage kind="notFound" />}
      {status === "success" && <RecipeDetail recipe={data} />}
    </>
  );
}
