import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { PictureStimulus } from "../PictureStimulus";
import type { LanguageMode } from "../../types";
import { chestDrain, describeDrain, drains, renderStoryboard } from "./chestDrain";
import { describeSetup, equipmentSetup, setups } from "./equipmentSetup";
import { comparisonStrip, describeComparison, renderStripPreview, stripOptions } from "./rhythmStripPreview";
import "./pictureSamples.css";

const groups = [
  { name: "Chest drains", zh: "胸腔引流", note: "Wet suction · Suction off", translation: "湿式吸引装置 · 未接负压" },
  { name: "IV setup", zh: "静脉输液", note: "Secondary infusion · Single channel with height-dependent flow", translation: "副袋输液 · 单通道，流量受液面高度差影响" },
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
          <PictureStimulus key={i} languageMode={languageMode} name={`Chest drain ${"ABCD"[i]}`}
            description={describeDrain(s)} render={options => chestDrain.renderSvg(s, options)} storyboard={renderStoryboard(s)} />
        ))}
        {index === 1 && setups.map((s, i) => (
          <PictureStimulus key={i} languageMode={languageMode} name={`IV setup ${"AB"[i]}`} description={describeSetup(s)} render={options => equipmentSetup.renderSvg(s, options)} />
        ))}
        {index === 2 && stripOptions.map((options, i) => (
          <PictureStimulus key={i} languageMode={languageMode} name={`ECG ${"AB"[i]}`} render={() => renderStripPreview(comparisonStrip, options)}
            description={describeComparison(options)} />
        ))}
      </div>
    </section>
  );
}
