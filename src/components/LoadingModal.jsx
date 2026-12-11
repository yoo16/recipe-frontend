import "../styles/LoadingModal.css";

// ロゴ付きの全画面ローディング。常にマウントし、visible の切替でフェードする
export default function LoadingModal({ visible }) {
  return (
    <div className={`loading-modal${visible ? " is-visible" : ""}`} role="status" aria-label="読み込み中" aria-hidden={!visible}>
      <img className="loading-modal__logo" src="/images/logo.svg" alt="" />
    </div>
  );
}
