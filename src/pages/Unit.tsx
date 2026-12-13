import React from "react";
import { Link, useParams } from "react-router-dom";
import { IconArrowLeft, IconArrowRight, IconDownload, IconFile, IconPlay } from "../components/icons";
import ListeningVisual from "../components/ListeningVisual";
import { usePage } from "../content/pageContent";
import RichText from "../content/RichText";
import SiteBlocks from "../content/SiteBlocks";
import { getDisplayUnitNumber, units, type Track } from "../data/listenings";
import { usePlayer } from "../player/PlayerContext";

const getAssetUrl = (path: string): string => {
  // Vite's BASE_URL already includes trailing slash (e.g., "/")
  const baseUrl = (import.meta as any).env?.BASE_URL || "/";
  // Remove leading slash from path if present, then combine with base
  const cleanPath = path.replace(/^\//, "");
  return `${baseUrl}${cleanPath}`;
};

export default function Unit() {
  const { unitId } = useParams();
  const unitNum = Number(unitId);
  const displayUnitNum = getDisplayUnitNumber(unitNum);
  const baseTracks = units[unitNum];
  const page = usePage(`unit-${unitNum}`);
  const { playUnitQueue } = usePlayer();

  if (!baseTracks) {
    return (
      <div className="unit-page">
        <div className="error-state">
          <h2>Unit not found</h2>
          <Link to="/listenings" className="btn-primary">← Back to Listenings</Link>
        </div>
      </div>
    );
  }

  const titles = page.lines("tracks");
  const tracks: Track[] = baseTracks.map((track, index) => ({ ...track, title: titles[index] || track.title }));
  const subtitle = page.text("subtitle");

  return (
    <div className="unit-page recording-page">
      <Link to="/listenings" className="back-link" aria-label="Back to listenings">
        <IconArrowLeft /> Back to Listenings
      </Link>

      <div className="listening-layout">
        <ListeningVisual unit={displayUnitNum} title={page.text("title") || `Unit ${displayUnitNum}`} />
        <div className="listening-details">
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
          <RichText className="unit-description rich-text" html={page.html("description")} />
          <ul className="tracks-list" role="list">
            {tracks.map((track, index) => (
              <li key={`${track.file}-${index}`} className="track-item">
                <h3 className="track-title">{track.title}</h3>
                {track.file ? (
                  <div className="track-actions">
                    <button
                      type="button"
                      className="btn-primary track-play-btn"
                      onClick={() => void playUnitQueue(unitNum, tracks, index)}
                      aria-label={`Play ${track.title} in sticky player`}
                    >
                      <IconPlay fill="currentColor" /> Play recording
                    </button>
                    <a
                      href={getAssetUrl(track.file)}
                      download
                      className="download-link"
                      aria-label={`Download ${track.title}`}
                    >
                      <IconDownload /> Download MP3
                    </a>
                  </div>
                ) : (
                  <p className="track-actions__hint">Recording will be added soon.</p>
                )}
              </li>
            ))}
          </ul>
          {tracks.some((track) => track.file) && (
            <p className="track-actions__hint">Keep listening while you browse other pages.</p>
          )}
          <Link
            to={`/scripts/unit/${unitNum}`}
            className="track-script-link"
            aria-label={`Read the listening script for Unit ${displayUnitNum}`}
          >
            <IconFile size={20} /> Read the listening script <IconArrowRight />
          </Link>
        </div>
      </div>

      <SiteBlocks blocks={page.blocks} />
    </div>
  );
}
