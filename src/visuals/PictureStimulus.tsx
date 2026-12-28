import { useEffect, useEffectEvent, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Maximize2, Pause, Play, X } from "lucide-react";
import type { LanguageMode } from "../types";
import type { Picture } from "./registry";
import "./pictureSamples.css";

const reducedMotion = "(prefers-reduced-motion: reduce)";

type PictureProps = Omit<Picture, "name"> & {
  name: string;
  nameZh?: string;
  caption?: { en: string; zh?: string };
  languageMode: LanguageMode;
  render: (options: { bilingual: boolean; stillAtSec?: number }) => string;
  translated?: boolean;
};

export function PictureStimulus({
  name, nameZh, caption, languageMode, render, storyboard: drawFrames, description, portrait, translated,
}: PictureProps) {
  const title = useId();
  const [revealed, setRevealed] = useState(false);
  const showChinese = languageMode === "always" || (languageMode === "on-tap" && (revealed || !!translated));
  const [bilingual, setBilingual] = useState(showChinese);
  const storyboard = drawFrames?.(bilingual);
  const [pausedAt, setPausedAt] = useState<number | undefined>(() => window.matchMedia(reducedMotion).matches ? 0 : undefined);
  const playing = pausedAt === undefined;
  const [expanded, setExpanded] = useState(false);
  const elapsed = useRef(0);
  const placeholder = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const graphic = useRef<HTMLDivElement>(null);

  // React assigns innerHTML again for a new object, even if the string
  // didn't change. Preserve both the live SVG node and its SMIL clocks.
  const svg = render({ bilingual, stillAtSec: pausedAt });
  const markup = useMemo(() => ({ __html: svg }), [svg]);
  const frames = useMemo(() => ({ __html: storyboard ?? "" }), [storyboard]);

  function rememberTime() {
    const drawing = graphic.current?.querySelector("svg");
    if (storyboard && playing && drawing?.isConnected) elapsed.current = drawing.getCurrentTime();
  }

  // Session language tabs and Translate all are outside this component.
  // Snapshot the live viewport before replacing its labels, before paint.
  useLayoutEffect(() => {
    if (showChinese === bilingual) return;
    rememberTime();
    setBilingual(showChinese);
  }, [showChinese, bilingual]);

  function pause() {
    rememberTime();
    setPausedAt(elapsed.current);
  }

  useEffect(() => {
    if (!storyboard || !playing) return;
    const media = window.matchMedia(reducedMotion);
    const onChange = () => { if (media.matches) pause(); };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [storyboard, playing]);

  useLayoutEffect(() => {
    if (!storyboard || !playing) return;
    // Each nested chamber has its own SMIL clock. Restore the master
    // immediately so a quick close can capture it. Chromium can register
    // the nested animations after the first callback when a dialog closes
    // quickly. Set their phase before paint and confirm it after one paint.
    const svg = graphic.current!.querySelector<SVGSVGElement>(".sample-image > svg")!;
    if (elapsed.current) svg.setCurrentTime(elapsed.current);
    const sync = () => {
      const time = svg.getCurrentTime();
      svg.querySelectorAll("svg").forEach(chamber => chamber.setCurrentTime(time));
    };
    let frame = requestAnimationFrame(() => {
      sync();
      frame = requestAnimationFrame(sync);
    });
    return () => cancelAnimationFrame(frame);
  }, [expanded, playing, storyboard, markup]);

  function close() {
    rememberTime();
    dialog.current?.close();
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  const closeBeforePrint = useEffectEvent(() => flushSync(close));
  useLayoutEffect(() => {
    if (!expanded) return;
    const modal = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!modal.open) modal.showModal();
    modal.querySelector<HTMLButtonElement>(".visual-focus-close")!.focus();
    const art = graphic.current!.querySelector<HTMLDivElement>(".sample-art")!;
    if (storyboard) art.scrollLeft = (art.scrollWidth - art.clientWidth) / 2;
    const beforePrint = () => closeBeforePrint();
    window.addEventListener("beforeprint", beforePrint);
    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      document.body.style.overflow = overflow;
    };
  }, [expanded, storyboard]);

  const heading = <>{name}{nameZh && bilingual && <span lang="zh-Hans"> {nameZh}</span>}</>;
  const controls = (
    <>
      {languageMode === "on-tap" && !bilingual && (
        <button type="button" lang="zh-Hans" aria-describedby={title}
          onClick={() => setRevealed(true)}>中文</button>
      )}
      {storyboard && (
        <button type="button" aria-describedby={title} onClick={playing ? pause : () => setPausedAt(undefined)}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
          {bilingual && <span lang="zh-Hans">{playing ? "暂停" : "播放"}</span>}
        </button>
      )}
    </>
  );

  const picture = (
    <div ref={graphic} className="sample-picture">
      {expanded && (
        <div className="sample-pan">↔ Scroll sideways {bilingual && <span lang="zh-Hans">左右滑动</span>}</div>
      )}
      <div className="sample-art" tabIndex={expanded ? 0 : undefined}
        role={expanded ? "region" : undefined} aria-label={expanded ? `${name} detail` : undefined}>
        <div role="img" lang="en" aria-label={description.en}>
          {/* The SVG has its own fallback label when used standalone. Avoid
              reading that image and its individual labels a second time. */}
          <div className="sample-image" aria-hidden="true" dangerouslySetInnerHTML={markup} />
        </div>
      </div>
      {/* An aria-label cannot mark a change of language. Keep the translation
          in the reading order outside the atomic image, with its own lang. */}
      {bilingual && <span className="sr-only" lang="zh-Hans">{description.zh}</span>}
      {!playing && storyboard && <div className="sample-frames" dangerouslySetInnerHTML={frames} />}
      {caption && <p className="picture-caption">{caption.en}{bilingual && caption.zh && <span lang="zh-Hans"> {caption.zh}</span>}</p>}
    </div>
  );

  return (
    <article className={portrait ? "picture-sample picture-portrait" : "picture-sample"} aria-labelledby={title}>
      <header>
        <h3 id={title}>{heading}</h3>
        {!expanded && controls}
        <button ref={trigger} type="button" title={`Enlarge ${name}`}
          onClick={() => {
            rememberTime();
            placeholder.current = graphic.current!.getBoundingClientRect().height;
            setExpanded(true);
          }}>
          <Maximize2 aria-hidden="true" />
          <span className="sr-only">Enlarge {name}{bilingual && <span lang="zh-Hans"> 放大</span>}</span>
        </button>
      </header>
      {expanded ? (
        <>
          <div style={{ height: placeholder.current }} />
          <dialog ref={dialog} className="visual-focus-dialog" aria-label={name}
            onClick={e => { if (e.target === e.currentTarget) close(); }}
            onCancel={e => { e.preventDefault(); close(); }}
            onClose={close}>
            <div className="visual-focus-panel">
              <header className="visual-focus-header">
                <h2>{heading}</h2>
                {controls}
                <button type="button" className="visual-focus-close" onClick={close}>
                  <X aria-hidden="true" /> Close {bilingual && <span lang="zh-Hans">关闭</span>}
                </button>
              </header>
              <div className="visual-focus-body">{picture}</div>
            </div>
          </dialog>
        </>
      ) : picture}
    </article>
  );
}
