import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, Maximize2, Pause, Play, X } from "lucide-react";
import type { LanguageMode } from "../../types";
import { chestDrain, drains, renderStoryboard } from "./chestDrain";
import { equipmentSetup, setups } from "./equipmentSetup";
import { comparisonStrip, describeComparison, renderStripPreview, stripOptions } from "./rhythmStripPreview";
import "./pictureSamples.css";

const groups = [
  { name: "Chest drains", zh: "胸腔引流", note: "Wet suction · Suction off", translation: "湿式吸引装置 · 未接负压" },
  { name: "IV setup", zh: "静脉输液", note: "Secondary infusion · Single channel with height-dependent flow", translation: "副袋输液 · 单通道输液泵，由液面高度差决定供液顺序" },
  { name: "ECG", zh: "心电图", note: "Lead II · 25 mm/s · 10 mm/mV", translation: "II 导联 · 25 毫米/秒 · 10 毫米/毫伏" },
];

export function PictureSamples({ languageMode, onBack }: { languageMode: LanguageMode; onBack: () => void }) {
  const [index, setIndex] = useState(0);
  const group = groups[index];
  const bilingual = languageMode === "always";
  return (
    <section className="picture-samples">
      <header>
        <button type="button" onClick={onBack}><ChevronLeft aria-hidden="true" /> Preview Lab</button>
        <h2>Picture samples{bilingual && <span lang="zh-Hans">图例预览</span>}</h2>
      </header>
      <div className="picture-groups" role="group" aria-label="Picture samples">
        {groups.map(({ name, zh }, i) => (
          <button key={name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {name}{bilingual && <span lang="zh-Hans">{zh}</span>}
          </button>
        ))}
      </div>
      <p className="picture-note">{group.note}{bilingual && <span lang="zh-Hans">{group.translation}</span>}</p>
      <div className="picture-grid" key={group.name}>
        {index === 0 && drains.map((s, i) => (
          <Sample key={i} name={`Chest drain ${"ABCD"[i]}`}
            svg={stillAtSec => chestDrain.renderSvg(s, { bilingual, stillAtSec })} storyboard={renderStoryboard(s)} />
        ))}
        {index === 1 && setups.map((s, i) => (
          <Sample key={i} name={`IV setup ${"AB"[i]}`} svg={equipmentSetup.renderSvg(s, { bilingual })} />
        ))}
        {index === 2 && stripOptions.map((options, i) => (
          <Sample key={i} name={`ECG ${"AB"[i]}`} svg={renderStripPreview(comparisonStrip, options)}
            description={describeComparison(options, bilingual)} />
        ))}
      </div>
    </section>
  );
}

const reducedMotion = "(prefers-reduced-motion: reduce)";

type SampleProps = {
  name: string;
  svg: string | ((stillAtSec?: number) => string);
  storyboard?: string;
  description?: string;
};

function Sample({ name, svg, storyboard, description }: SampleProps) {
  const title = useId();
  const [pausedAt, setPausedAt] = useState<number | undefined>(() => window.matchMedia(reducedMotion).matches ? 0 : undefined);
  const playing = pausedAt === undefined;
  const [expanded, setExpanded] = useState(false);
  const elapsed = useRef(0);
  const placeholder = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const graphic = useRef<HTMLDivElement>(null);

  function pause() {
    setPausedAt(graphic.current!.querySelector("svg")!.getCurrentTime());
  }

  useEffect(() => {
    if (!storyboard || !playing) return;
    const media = window.matchMedia(reducedMotion);
    const onChange = () => { if (media.matches) pause(); };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [storyboard, playing]);

  // A paused picture is a deterministic still, with no live animation
  // timelines to restart on remount. Only the playing view needs a seek.
  useLayoutEffect(() => {
    if (!storyboard || !playing) return;
    // Nested SVG viewports may run independent animation timelines.
    const viewports = graphic.current!.querySelectorAll<SVGSVGElement>(".sample-art svg");
    viewports.forEach(viewport => {
      viewport.pauseAnimations();
      viewport.setCurrentTime(elapsed.current);
      viewport.unpauseAnimations();
    });
    return () => { elapsed.current = viewports[0].getCurrentTime(); };
  }, [expanded, playing, storyboard]);

  useLayoutEffect(() => {
    if (!expanded) return;
    const modal = dialog.current!;
    modal.showModal();
    modal.querySelector<HTMLButtonElement>(".visual-focus-close")!.focus();
    const art = graphic.current!.querySelector<HTMLDivElement>(".sample-art")!;
    if (storyboard) art.scrollLeft = (art.scrollWidth - art.clientWidth) / 2;
  }, [expanded, storyboard]);

  const motion = storyboard && (
    <button type="button" aria-describedby={title} onClick={playing ? pause : () => setPausedAt(undefined)}>
      {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      {playing ? "Pause" : "Play"} / <span lang="zh-Hans">{playing ? "暂停" : "播放"}</span>
    </button>
  );

  const picture = (
    <div ref={graphic} className="sample-picture">
      {expanded && (
        <div className="sample-pan">↔ Scroll sideways / <span lang="zh-Hans">左右滑动</span></div>
      )}
      <div className="sample-art" tabIndex={expanded ? 0 : undefined}
        role={description ? "img" : undefined} aria-label={description}
        dangerouslySetInnerHTML={{ __html: typeof svg === "string" ? svg : svg(pausedAt) }} />
      {!playing && storyboard && <div className="sample-frames" dangerouslySetInnerHTML={{ __html: storyboard }} />}
    </div>
  );

  return (
    <article className="picture-sample" aria-labelledby={title}>
      <header>
        <h3 id={title}>{name}</h3>
        {!expanded && motion}
        <button ref={trigger} type="button" title="Enlarge / 放大" aria-label={`Enlarge ${name} / 放大`}
          onClick={() => {
            placeholder.current = graphic.current!.getBoundingClientRect().height;
            setExpanded(true);
          }}>
          <Maximize2 aria-hidden="true" />
        </button>
      </header>
      {expanded ? (
        <>
          <div style={{ height: placeholder.current }} />
          <dialog ref={dialog} className="visual-focus-dialog" aria-label={name}
            onClick={e => { if (e.target === e.currentTarget) dialog.current!.close(); }}
            onClose={() => {
              setExpanded(false);
              trigger.current?.focus({ preventScroll: true });
            }}>
            <div className="visual-focus-panel">
              <header className="visual-focus-header">
                <h2>{name}</h2>
                {motion}
                <button type="button" className="visual-focus-close" onClick={() => dialog.current!.close()}>
                  <X aria-hidden="true" /> Close / <span lang="zh-Hans">关闭</span>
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
