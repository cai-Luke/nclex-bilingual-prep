// MAINT-2026-12-15-FB01-REWRITE-A · gpt · preconditions from f5b9ee580728b200a01d7fcd975b9677ee5295f4
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["stem"],
    before: {"en":"A client begins having a generalized tonic-clonic seizure while in bed. Place the nurse's actions in the correct order.","zh":"一位卧床患者开始发生全身强直-阵挛性癫痫发作。请将护士行动按正确顺序排列。"},
    after: {"en":"A client in bed begins a generalized tonic-clonic seizure. Help is on the way. Initially the movements are too forceful for safe turning. They ease enough for a gentle turn before they stop. Put the nurse’s actions in order.","zh":"一名卧床患者开始出现全身强直阵挛性发作，支援人员正在赶来。起初抽动剧烈，无法安全翻身。抽动停止前幅度减小，已能轻柔翻身。请按顺序排列护士的操作。"},
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["options"],
    before: [
      {"id":"A","en":"Turn the client onto the side if possible.","zh":"如果可能，将患者转为侧卧。"},
      {"id":"D","en":"Assess airway and level of consciousness after movements stop.","zh":"抽动停止后评估气道和意识水平。"},
      {"id":"B","en":"Protect the head and remove nearby hazards.","zh":"保护头部并移开周围危险物。"},
      {"id":"E","en":"Document the characteristics and duration of the seizure.","zh":"记录癫痫发作的特征和持续时间。"},
      {"id":"C","en":"Note the time the seizure begins.","zh":"记录癫痫发作开始时间。"},
    ],
    after: [
      {"id":"A","en":"Gently turn the client onto one side as soon as it is safe.","zh":"一旦能安全翻身，轻柔地将患者转为侧卧。"},
      {"id":"D","en":"When the jerking stops, reassess the airway, breathing and level of consciousness.","zh":"抽动停止时，重新评估气道、呼吸和意识水平。"},
      {"id":"B","en":"Start timing the seizure while cushioning the head and clearing hazards.","zh":"开始计时，同时垫护头部并移开危险物品。"},
      {"id":"E","en":"After reassessment and necessary care, document the duration, movements and recovery.","zh":"复评并完成必要护理后，记录发作时长、抽动表现和恢复情况。"},
    ],
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["correct"],
    before: [
      "C",
      "B",
      "A",
      "D",
      "E",
    ],
    after: [
      "B",
      "A",
      "D",
      "E",
    ],
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["rationale","correct"],
    before: {"en":"The nurse first notes the start time, then protects the client from injury, positions for secretion drainage when possible, assesses airway and consciousness after the seizure, and documents findings.","zh":"护士首先记录开始时间，然后保护患者免受伤害，可能时采取有利于分泌物引流的体位，发作后评估气道和意识，最后记录发现。"},
    after: {"en":"Time the event while preventing injury. Stay with the client and monitor breathing throughout. In this case a safe turn becomes possible before the seizure ends. Reassess immediately afterward and address urgent needs before charting.","zh":"计时与防止受伤应同时进行。全程陪伴患者并观察呼吸。本例在发作结束前已有条件安全翻身。发作结束后立即复评，处理紧急问题后再记录。"},
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["rationale","byChoice"],
    before: [
      {"refId":"A","en":"Side positioning helps reduce aspiration risk when it can be done safely.","zh":"在安全可行时侧卧有助于降低误吸风险。"},
      {"refId":"B","en":"Protecting the head and clearing hazards prevents injury during movements.","zh":"保护头部并清除危险物可预防抽动期间受伤。"},
      {"refId":"C","en":"Seizure duration guides urgency and treatment decisions, so timing starts immediately.","zh":"发作持续时间会影响紧急程度和治疗决策，因此应立即开始计时。"},
      {"refId":"D","en":"Airway and neurologic status are assessed after motor activity stops.","zh":"运动活动停止后评估气道和神经状态。"},
      {"refId":"E","en":"Documentation follows assessment and includes duration and observed characteristics.","zh":"记录应在评估后进行，包括持续时间和观察到的特征。"},
    ],
    after: [
      {"refId":"A","en":"Side positioning helps secretions drain. Wait until the turn can be made without force.","zh":"侧卧有助于分泌物流出。等到无需用力即可翻身时再操作。"},
      {"refId":"B","en":"Protect the head at onset while noting the time so that the duration is known.","zh":"发作开始时保护头部并同时记下时间，以便掌握发作时长。"},
      {"refId":"D","en":"Check for airway obstruction, abnormal breathing or impaired recovery as soon as the movements stop.","zh":"抽动一停止就检查有无气道阻塞、呼吸异常或意识恢复不良。"},
      {"refId":"E","en":"Document observations and the response to care once immediate needs have been met.","zh":"满足紧急护理需求后，记录观察结果及患者对护理的反应。"},
    ],
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["testTakingStrategy"],
    before: {"en":"During a seizure, do not restrain or place anything in the mouth; protect from injury, time the event, then reassess airway.","zh":"癫痫发作时不要约束患者或向口中放物；应防止受伤、计时，然后重新评估气道。"},
    after: {"en":"Use the change in movement to identify when turning is safe. Never restrain the client or put anything in the mouth.","zh":"根据抽动的变化判断何时可安全翻身。切勿约束患者或将物品放入口中。"},
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
  setValue({
    id: "gpt_canonical_or_seizure_safety_032",
    path: ["glossary"],
    before: [
      {"termEn":"tonic-clonic seizure","termZh":"强直-阵挛性癫痫发作","defZh":"表现为全身僵硬和节律性抽动的癫痫发作。"},
      {"termEn":"aspiration","termZh":"误吸","defZh":"液体或物质进入气道，可能导致窒息或肺部感染。"},
    ],
    after: [
      {"termEn":"tonic-clonic seizure","termZh":"强直阵挛性发作","defZh":"表现为肌肉强直和节律性抽动的癫痫发作。"},
      {"termEn":"airway","termZh":"气道","defZh":"空气进出肺部所经过的通道。"},
    ],
    note: "Combine timing and protection in B, retire redundant C, anchor the safe turn before jerking stops.",
  }),
]);
