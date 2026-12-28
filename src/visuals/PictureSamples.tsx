import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import type { LanguageMode, QuestionVisual } from "../types";
import { VisualStimulus } from "./VisualStimulus";
import { drains } from "./kinds/chest_drain";
import { equipmentPairs, setups } from "./kinds/equipment_setup";
import { burnSamples } from "./kinds/burn_map";
import { monitorSamples } from "./kinds/fetal_monitoring";
import { glucoseSamples } from "./kinds/lab_trend";
import { mealSamples, airSamples, rulerSamples, stepSamples, windowSamples, cribSamples } from "./kinds/clinical_scene";
import { positions } from "./kinds/fundal_position";
import type { RhythmStripVisual } from "./kinds/rhythmStrip";

const strip: RhythmStripVisual = { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, durationSec: 3.2, lead: "II" };
const groups: { name: string; zh: string; note: string; translation: string; pictures: QuestionVisual[] }[] = [
  {
    name: "Chest drains", zh: "胸腔引流", note: "Wet suction · A–D off · E–F on", translation: "湿式吸引装置 · A–D 未接负压 · E–F 已接负压",
    pictures: [...drains, ...[drains[3], drains[0]].map(s => ({ ...s, suctionOn: true, drainageMl: 250 }))],
  },
  {
    name: "IV setup", zh: "静脉输液", note: "Secondary infusion · Single channel with height-dependent flow",
    translation: "副袋输液 · 单通道，流量受液面高度差影响", pictures: setups,
  },
  {
    name: "ECG", zh: "心电图", note: "Lead II · 25 mm/s · 10 mm/mV", translation: "II 导联 · 25 毫米/秒 · 10 毫米/毫伏",
    pictures: [
      { ...strip, stOffsetMv: 0.2 }, { ...strip, stOffsetMv: 0 }, { ...strip, stOffsetMv: -0.2 },
      { ...strip, tWave: "flat_with_u" }, { ...strip, tWave: "peaked" },
    ],
  },
  {
    name: "Equipment", zh: "护理设备", note: "Oxygen · Urinary drainage · Tube feeding · Speaking valve",
    translation: "吸氧 · 导尿 · 管饲 · 发声阀", pictures: equipmentPairs.flat(),
  },
  {
    name: "Fundus", zh: "宫底", note: "Front view · Centimeters", translation: "正面图 · 单位为厘米", pictures: positions,
  },
  {
    name: "Breakfast", zh: "早餐", note: "Tray and star sheet", translation: "餐盘和练习纸", pictures: mealSamples,
  },
  {
    name: "Doorways", zh: "病房门口", note: "Closed doors · Gaps enlarged", translation: "房门关闭 · 门缝已放大", pictures: airSamples,
  },
  {
    name: "Forearm", zh: "前臂", note: "Inner forearm · Millimeters", translation: "前臂内侧 · 毫米", pictures: rulerSamples,
  },
  {
    name: "Body maps", zh: "体表图", note: "Adult · Two views", translation: "成人 · 正面和背面", pictures: burnSamples,
  },
  {
    name: "Monitor", zh: "监护图", note: "Fetal heart rate and uterine activity", translation: "胎心率和宫缩", pictures: monitorSamples,
  },
  {
    name: "Glucose", zh: "血糖", note: "One hour · mg/dL", translation: "一小时 · 毫克/分升", pictures: glucoseSamples,
  },
  {
    name: "Walking", zh: "行走", note: "Overhead view · One sequence", translation: "俯视图 · 一组动作", pictures: stepSamples,
  },
  {
    name: "Window", zh: "窗户", note: "Two days · One eye", translation: "两天 · 同一只眼睛", pictures: windowSamples,
  },
  {
    name: "Crib", zh: "婴儿床", note: "Crib and shelf · Overhead view", translation: "婴儿床和置物架 · 俯视图", pictures: cribSamples,
  },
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
        {group.pictures.map((visual, i) => (
          <VisualStimulus key={i} visual={visual} languageMode={languageMode}
            sampleLabel={`${index === 0 ? "Chest drain" : group.name} ${String.fromCharCode(65 + i)}`} />
        ))}
      </div>
    </section>
  );
}
