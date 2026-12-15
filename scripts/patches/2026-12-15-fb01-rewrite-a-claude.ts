// MAINT-2026-12-15-FB01-REWRITE-A · claude · preconditions from f5b9ee580728b200a01d7fcd975b9677ee5295f4
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["stem"],
    before: {"en":"A nurse is completing a Braden Scale assessment for a 72-year-old client admitted to an inpatient rehabilitation unit after a left-hemisphere stroke. The client has right-sided hemiplegia, requires a mechanical lift for all transfers, is incontinent of urine, eats approximately 50% of meals, and reports no discomfort when positioned on bony prominences. For each client finding, indicate whether it places the client at increased risk or does not increase the risk for pressure injury development.","zh":"护士正在为一名72岁左侧大脑半球卒中后入住康复科的患者进行Braden量表评估。该患者右侧偏瘫，所有转移均需使用机械升降器，存在尿失禁，每餐进食约50%，当压在骨突时不诉不适。请针对每项患者发现，判断该因素是否增加患者发生压力性损伤的风险。"},
    after: {"en":"A nurse assesses a client in stroke rehabilitation. For each finding, decide whether it directly informs the score on a Braden Scale subscale.","zh":"护士正在评估一名接受卒中康复治疗的患者。请判断每项资料能否直接用于 Braden 量表某一分项的评分。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["matrix","rows"],
    before: [
      {"id":"r1","en":"Right-sided hemiplegia requiring mechanical lift","zh":"右侧偏瘫、需要机械升降器转移"},
      {"id":"r2","en":"Urinary incontinence","zh":"尿失禁"},
      {"id":"r3","en":"Consuming approximately 50% of meals","zh":"每餐进食约50%"},
      {"id":"r4","en":"Absence of discomfort sensation over bony prominences","zh":"骨突部位无不适感觉"},
      {"id":"r5","en":"Age of 72 years","zh":"72岁高龄"},
    ],
    after: [
      {"id":"r1","en":"Right hemiplegia with inability to shift weight in bed without help","zh":"右侧偏瘫，卧床时需他人帮助才能转移身体重心"},
      {"id":"r2","en":"Urine frequently leaves the skin damp between linen changes","zh":"两次更换床单之间，皮肤经常因尿液而潮湿"},
      {"id":"r3","en":"Usually eats half of each meal, including little protein, and rarely takes supplements","zh":"平时每餐吃约一半，蛋白质摄入少，且很少服用营养补充剂"},
      {"id":"r4","en":"On examination, cannot feel pressure over the right heel or signal discomfort there","zh":"检查时无法感知右足跟受压，也无法示意该处不适"},
      {"id":"r5","en":"Age 72 years","zh":"年龄 72 岁"},
    ],
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["matrix","columns"],
    before: [
      {"id":"c2","en":"Does not increase risk for pressure injury","zh":"不增加压力性损伤风险"},
      {"id":"c1","en":"Increased risk for pressure injury","zh":"增加压力性损伤风险"},
    ],
    after: [
      {"id":"c2","en":"Does not affect a Braden subscale","zh":"不影响 Braden 分项评分"},
      {"id":"c1","en":"Affects a Braden subscale","zh":"影响 Braden 分项评分"},
    ],
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["correct"],
    before: [
      {"rowId":"r1","columnIds":["c1"]},
      {"rowId":"r2","columnIds":["c1"]},
      {"rowId":"r3","columnIds":["c1"]},
      {"rowId":"r4","columnIds":["c1"]},
      {"rowId":"r5","columnIds":["c1"]},
    ],
    after: [
      {"rowId":"r1","columnIds":["c1"]},
      {"rowId":"r2","columnIds":["c1"]},
      {"rowId":"r3","columnIds":["c1"]},
      {"rowId":"r4","columnIds":["c1"]},
      {"rowId":"r5","columnIds":["c2"]},
    ],
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","correct"],
    before: {"en":"All five findings increase the risk for pressure injury. The Braden Scale evaluates sensory perception, moisture, activity, mobility, nutrition, and friction/shear. Hemiplegia severely limits mobility and activity, urinary incontinence creates a moist environment that macerates skin, inadequate nutrition impairs tissue integrity, impaired sensation prevents the client from perceiving early tissue damage, and advanced age is associated with thinner, less elastic skin and slower wound healing.","zh":"以上五项发现均增加压力性损伤风险。Braden量表从感觉感知、潮湿度、活动度、移动能力、营养状况及摩擦力/剪切力进行评估。偏瘫严重限制移动和活动能力；尿失禁使皮肤处于潮湿环境中导致浸渍；营养摄入不足损害组织完整性；感觉减退使患者无法感知早期组织损伤；高龄则导致皮肤变薄、弹性下降并延缓伤口愈合。"},
    after: {"en":"The Braden Scale assesses sensory perception, moisture, activity, mobility, nutrition and friction/shear. The findings describe four of these domains. Age can contribute to overall risk, but the scale assigns no points for age itself.","zh":"Braden 量表评估感觉、潮湿程度、活动能力、移动能力、营养及摩擦力与剪切力。题中资料涉及其中四项。年龄可影响总体风险，但量表不按年龄本身计分。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","byChoice",{"refId":"r1"}],
    before: {"refId":"r1","en":"Hemiplegia with dependence on a mechanical lift indicates severely limited mobility and inability to independently reposition, scoring low on Braden mobility and activity subscales.","zh":"偏瘫伴需机械升降器表明移动能力严重受限，无法自主翻身变换体位，Braden量表活动度和移动能力评分均很低。"},
    after: {"refId":"r1","en":"Needing help to shift weight directly describes mobility, the ability to change body position.","zh":"改变身体重心需协助，直接反映患者变换体位的移动能力。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","byChoice",{"refId":"r2"}],
    before: {"refId":"r2","en":"Urinary incontinence keeps the skin persistently moist, causing maceration that weakens the skin barrier and increases vulnerability to friction and pressure damage.","zh":"尿失禁使皮肤持续潮湿，导致皮肤浸渍、屏障功能减弱，增加摩擦和压力对组织的损伤风险。"},
    after: {"refId":"r2","en":"The frequency of skin exposure to urine informs the moisture score.","zh":"皮肤接触尿液而潮湿的频率是潮湿程度评分的依据。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","byChoice",{"refId":"r3"}],
    before: {"refId":"r3","en":"Eating only 50% of meals indicates probable inadequate protein and calorie intake, which impairs collagen synthesis and tissue repair—scored as 'probably inadequate' on the Braden nutrition subscale.","zh":"每餐仅进食50%提示蛋白质和热量摄入很可能不足，影响胶原合成和组织修复，在Braden营养评分中归为“可能不足”。"},
    after: {"refId":"r3","en":"Usual food intake, protein sources and supplements inform nutrition. A meal percentage alone cannot establish the score.","zh":"平时的进食量、蛋白质来源和营养补充情况均用于评估营养。仅凭进餐百分比无法确定得分。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","byChoice",{"refId":"r4"}],
    before: {"refId":"r4","en":"Inability to feel discomfort over bony prominences reflects impaired sensory perception; the client cannot respond to pressure signals by shifting weight, a critical self-protective mechanism.","zh":"骨突部位无法感知不适反映感觉感知受损，患者无法通过自主移动来减压，丧失了重要的自我保护机制。"},
    after: {"refId":"r4","en":"Testing demonstrates a sensory deficit that can impair the response to pressure. Silence alone would not establish this deficit.","zh":"检查证实感觉受损，可影响患者对受压的反应。仅凭患者未诉不适无法判定感觉受损。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["rationale","byChoice",{"refId":"r5"}],
    before: {"refId":"r5","en":"Aging skin is thinner with reduced subcutaneous fat and decreased elasticity; older adults also have slower cell turnover, placing them at higher baseline risk for pressure injury.","zh":"老年人皮肤变薄、皮下脂肪减少、弹性降低，细胞更新速度减缓，基线压力性损伤风险较高。"},
    after: {"refId":"r5","en":"Consider older age in the broader risk assessment. It has no separate score on the Braden Scale.","zh":"综合评估风险时应考虑高龄。Braden 量表没有单独的年龄评分项。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["testTakingStrategy"],
    before: {"en":"Recall the six Braden Scale subscales (sensory perception, moisture, activity, mobility, nutrition, and friction/shear) and map each finding to the subscale it affects. Any finding that lowers a subscale score increases overall risk. Some risk factors, such as advanced age, are not Braden subscales but still increase risk.","zh":"回忆Braden量表的六个子量表（感觉感知、潮湿度、活动度、移动能力、营养状况、摩擦力/剪切力），将每项患者发现与其影响的子量表对应。任何降低子量表评分的发现都会增加总体风险。有些危险因素（如高龄）不属于Braden子量表，但同样会增加风险。"},
    after: {"en":"Name the specific subscale that would use each observation. Keep other clinical risk factors in mind when planning prevention.","zh":"逐项找出可使用该资料的具体评分分项。制定预防计划时，还应考虑其他临床危险因素。"},
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["glossary"],
    before: [
      {"termEn":"Braden Scale","termZh":"Braden量表","defZh":"用于评估压力性损伤风险的标准化工具，包含六个子量表，总分越低风险越高。"},
      {"termEn":"hemiplegia","termZh":"偏瘫","defZh":"身体一侧肢体完全瘫痪，常见于脑卒中后。"},
      {"termEn":"maceration","termZh":"皮肤浸渍","defZh":"皮肤长时间暴露于潮湿环境中导致软化、发白和完整性丧失。"},
      {"termEn":"bony prominence","termZh":"骨突","defZh":"骨骼突出于皮肤表面的部位（如骶骨、坐骨结节），是压力性损伤的好发位置。"},
    ],
    after: [
      {"termEn":"Braden Scale","termZh":"Braden 量表","defZh":"通过六个分项评估压力性损伤风险的工具，总分越低提示风险越高。"},
      {"termEn":"hemiplegia","termZh":"偏瘫","defZh":"身体一侧肢体瘫痪。"},
      {"termEn":"sensory perception","termZh":"感觉能力","defZh":"感知受压所致不适并作出有意义反应的能力。"},
    ],
    note: "Assess Braden subscale evidence separately from general risk.",
  }),
]);
