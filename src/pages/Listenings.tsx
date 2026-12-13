import React from "react";
import { Link } from "react-router-dom";
import { UnitCard } from "../components/ListeningVisual";
import { usePage } from "../content/pageContent";
import RichText from "../content/RichText";
import SiteBlocks from "../content/SiteBlocks";
import { displayUnits } from "../data/listenings";

export default function Listenings() {
  const page = usePage("recordings");
  const downloadNote = page.text("downloadNote");
  return (
    <div className="listenings-page">
      <div className="page-header">
        <h2 className="page-title">{page.text("title")}</h2>
        <p className="page-subtitle">
          <Link to="/" className="listenings-home-link">
            Welcome page
          </Link>
          <span className="page-subtitle__sep" aria-hidden="true">
            {" "}
            ·{" "}
          </span>
          Select a unit to begin
        </p>
        <p className="page-subtitle">
          Looking for text versions?{" "}
          <Link to="/listening-scripts" className="listenings-home-link">
            Open Listening Scripts
          </Link>
        </p>
        <div className="listenings-download-wrap">
          <a
            href="/listenings/listening-tracks-all.zip"
            className="listenings-download-btn"
            download="ilsbook-listening-tracks-all.zip"
          >
            Download all listening tracks (.zip)
          </a>
          {downloadNote ? <p className="listenings-download-note">{downloadNote}</p> : null}
        </div>
      </div>

      <RichText className="page-intro rich-text" html={page.html("intro")} />

      <ul className="units-grid" role="list">
        {displayUnits.map(({ displayUnitNumber, internalUnitId }) => (
          <UnitCard key={internalUnitId} unit={displayUnitNumber} to={`/unit/${internalUnitId}`} />
        ))}
      </ul>

      <SiteBlocks blocks={page.blocks} />
    </div>
  );
}
