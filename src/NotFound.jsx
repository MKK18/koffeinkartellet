import { navigate } from "./router.js";
import { EmptyCupArt } from "./art.jsx";

// 404: an empty cup and one way back.
export default function NotFound({ loggedIn }) {
  return (
    <div className="ct auth">
      <div className="auth-col" style={{ textAlign: "center" }}>
        <div className="auth-card" style={{ padding: "40px 28px 32px" }}>
          <EmptyCupArt size={150} />
          <h1 style={{ marginTop: 18 }}>Nothing at this address</h1>
          <p className="auth-lede" style={{ marginInline: "auto", maxWidth: "32ch" }}>The link may be old, or the page was moved. Head back home.</p>
          <button type="button" onClick={() => navigate(loggedIn ? "/app" : "/")} className="btn btn-primary" style={{ marginTop: 8 }}>
            {loggedIn ? "Back home" : "Back to the start"}
          </button>
        </div>
      </div>
    </div>
  );
}
