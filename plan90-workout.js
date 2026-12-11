/* ============================================================================
   قسم «التمرين» — موديول جوه تطبيق خطة ٩٠ يوم
   WO.html() بيرجّع الشاشة، وWO.bind() بتربط الأزرار. أوفلاين بالكامل.
   ========================================================================== */
(function () {
  'use strict';
  /* ---- الرسومات (SVG) ---- */
/* ============================================================================
   رسومات التمارين — كلها SVG مرسومة عندنا من الصفر (مفيش أي صورة أو أصل من
   أي تطبيق تاني). كل رسمة على شبكة 120×100: الجذع خط تقيل والطرف المتحرك
   بلون الإميرالد، والأرض خط إميرالد خفيف.
   .b = الجذع · .l = طرف · .acc = طرف متحرك · .h = الراس · .gnd = الأرض
   ========================================================================== */
var POSES = {
  pushup: '<path class="gnd" d="M6 89H114"/><path class="b" d="M40 62 72 70"/><path class="l" d="M72 70 90 79 104 87"/><circle class="h" cx="26" cy="57" r="8.5"/><path class="acc" d="M40 62 39 74 36 87"/>',
  knee_pushup: '<path class="gnd" d="M6 89H114"/><path class="b" d="M40 62 72 70"/><path class="l" d="M72 70 88 87"/><path class="l" d="M88 87 104 72"/><circle class="h" cx="26" cy="57" r="8.5"/><path class="acc" d="M40 62 39 74 36 87"/>',
  wide_pushup: '<path class="gnd" d="M6 89H114"/><path class="b" d="M40 62 72 70"/><path class="l" d="M72 70 90 79 104 87"/><circle class="h" cx="26" cy="57" r="8.5"/><path class="acc" d="M40 62 32 74 24 87"/>',
  wall_pushup: '<path class="gnd" d="M6 89H114"/><path class="gnd" d="M104 8V92"/><path class="b" d="M54 34 52 62"/><path class="l" d="M52 62 52 88 64 88"/><circle class="h" cx="54" cy="24" r="8.5"/><path class="acc" d="M54 34 76 32 98 36"/>',
  incline: '<path class="gnd" d="M6 89H114"/><path class="gnd" d="M84 62H114V90"/><path class="b" d="M60 60 34 72"/><path class="l" d="M34 72 18 80 8 87"/><circle class="h" cx="67" cy="50" r="8.5"/><path class="acc" d="M60 60 78 58 94 62"/>',
  palm_press: '<path class="b" d="M60 28 60 58"/><path class="l" d="M60 58 50 74 46 88"/><path class="l" d="M60 58 70 74 74 88"/><circle class="h" cx="60" cy="18" r="8.5"/><path class="acc" d="M48 36 54 46 60 50"/><path class="acc" d="M72 36 66 46 60 50"/>',
  floor_fly: '<path class="b" d="M60 26 60 62"/><path class="l" d="M60 62 50 76 46 88"/><path class="l" d="M60 62 70 76 74 88"/><circle class="h" cx="60" cy="16" r="8.5"/><path class="acc" d="M54 32 36 38 18 40"/><path class="l" d="M66 32 84 38 102 40"/>',
  plank: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 62 68 68"/><path class="l" d="M68 68 86 78 102 87"/><circle class="h" cx="24" cy="58" r="8.5"/><path class="acc" d="M34 62 30 87"/><path class="acc" d="M30 87H44"/>',
  plank_updown: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 62 68 68"/><path class="l" d="M68 68 86 78 102 87"/><circle class="h" cx="24" cy="58" r="8.5"/><path class="l" d="M34 62 30 87"/><path class="acc" d="M34 62 44 44 52 40"/>',
  crunch: '<path class="gnd" d="M6 89H114"/><path class="b" d="M38 68 72 84"/><path class="l" d="M72 84 88 62 100 84"/><path class="l" d="M100 84 108 86"/><circle class="h" cx="28" cy="60" r="8.5"/><path class="acc" d="M38 68 30 60 24 56"/>',
  situp: '<path class="gnd" d="M6 89H114"/><path class="b" d="M50 58 78 84"/><path class="l" d="M78 84 92 62 102 84"/><path class="l" d="M102 84 110 86"/><circle class="h" cx="42" cy="48" r="8.5"/><path class="acc" d="M50 58 44 48 40 44"/>',
  vup: '<path class="gnd" d="M6 89H114"/><path class="b" d="M58 86 46 60"/><path class="l" d="M58 86 94 54"/><circle class="h" cx="40" cy="52" r="8.5"/><path class="acc" d="M46 60 74 48 90 44"/>',
  hollow: '<path class="gnd" d="M6 89H114"/><path class="b" d="M44 76 76 82"/><circle class="h" cx="36" cy="72" r="8.5"/><path class="acc" d="M44 76 28 66 14 62"/><path class="l" d="M76 82 96 70 108 64"/>',
  leg_raise: '<path class="gnd" d="M6 89H114"/><path class="b" d="M32 82 66 85"/><path class="l" d="M32 82 50 86"/><circle class="h" cx="24" cy="80" r="8.5"/><path class="acc" d="M66 85 70 62 72 46"/><path class="l" d="M66 85 78 64 84 50"/>',
  heel_tap: '<path class="gnd" d="M6 89H114"/><path class="b" d="M40 77 72 85"/><path class="l" d="M72 85 86 62 98 84"/><path class="l" d="M98 84 106 86"/><circle class="h" cx="30" cy="70" r="8.5"/><path class="acc" d="M40 77 64 80 90 82"/>',
  dead_bug: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 82 66 85"/><circle class="h" cx="26" cy="78" r="8.5"/><path class="acc" d="M34 82 32 64 30 50"/><path class="l" d="M66 85 82 66 92 84"/><path class="l" d="M66 85 96 76"/>',
  bicycle: '<path class="gnd" d="M6 89H114"/><path class="b" d="M37 79 68 85"/><path class="l" d="M68 85 84 64 96 72"/><path class="l" d="M68 85 98 84"/><circle class="h" cx="28" cy="72" r="8.5"/><path class="acc" d="M37 79 56 72 76 66"/>',
  russian_twist: '<path class="gnd" d="M6 89H114"/><path class="b" d="M54 86 44 62"/><path class="l" d="M54 86 74 66 90 86"/><circle class="h" cx="38" cy="52" r="8.5"/><path class="acc" d="M44 66 58 70 72 72"/>',
  side_plank: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 64 66 72"/><path class="l" d="M66 72 98 87"/><circle class="h" cx="26" cy="56" r="8.5"/><path class="acc" d="M34 64 30 87"/><path class="l" d="M30 87H44"/><path class="acc" d="M34 64 30 40"/>',
  superman: '<path class="gnd" d="M6 89H114"/><path class="b" d="M44 70 76 74"/><circle class="h" cx="34" cy="68" r="8.5"/><path class="acc" d="M44 70 28 60 14 50"/><path class="acc" d="M76 74 94 64 108 56"/>',
  bird_dog: '<path class="gnd" d="M6 89H114"/><path class="b" d="M38 62 74 66"/><path class="l" d="M38 62 36 87"/><path class="l" d="M74 66 76 87"/><circle class="h" cx="28" cy="56" r="8.5"/><path class="acc" d="M38 62 20 52 8 48"/><path class="acc" d="M74 66 92 56 106 50"/>',
  reverse_plank: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 66 66 60"/><path class="l" d="M66 60 86 74 98 87"/><circle class="h" cx="28" cy="58" r="8.5"/><path class="acc" d="M34 66 28 87"/>',
  squat: '<path class="gnd" d="M6 89H114"/><path class="b" d="M56 28 52 54"/><path class="l" d="M52 54 66 60 62 87"/><path class="l" d="M62 87 78 88"/><circle class="h" cx="56" cy="18" r="8.5"/><path class="acc" d="M56 34 68 40 80 42"/>',
  jump_squat: '<path class="gnd" d="M6 89H114"/><path class="b" d="M56 28 52 52"/><path class="l" d="M52 52 64 58 60 82"/><path class="l" d="M60 82 76 84"/><circle class="h" cx="56" cy="18" r="8.5"/><path class="acc" d="M56 32 68 18 76 8"/><path class="l" d="M56 32 44 18 36 8"/>',
  calf: '<path class="gnd" d="M6 89H114"/><path class="b" d="M58 28 58 58"/><path class="l" d="M58 58 56 72 58 86 70 89"/><circle class="h" cx="58" cy="18" r="8.5"/><path class="acc dash" d="M58 92q6 4 14 0"/>',
  bridge: '<path class="gnd" d="M6 89H114"/><path class="b" d="M32 86 60 62"/><path class="l" d="M60 62 80 60 88 86"/><path class="l" d="M88 86 100 87"/><circle class="h" cx="23" cy="80" r="8.5"/><path class="acc" d="M32 86 18 87"/>',
  wall_sit: '<path class="gnd" d="M6 89H114"/><path class="gnd" d="M104 6V92"/><path class="b" d="M84 34 90 60"/><path class="l" d="M90 60 58 62 56 88"/><path class="l" d="M56 88H70"/><circle class="h" cx="84" cy="24" r="8.5"/><path class="acc" d="M84 40 66 46 56 50"/>',
  lunge: '<path class="gnd" d="M6 89H114"/><path class="b" d="M48 28 50 52"/><path class="l" d="M50 52 32 62 28 87"/><path class="l" d="M28 87H42"/><path class="l" d="M50 52 72 74 90 87"/><path class="l" d="M90 87 102 86"/><circle class="h" cx="48" cy="18" r="8.5"/><path class="acc" d="M48 34 60 40 70 44"/>',
  step_up: '<path class="gnd" d="M6 89H114"/><path class="gnd" d="M74 64H114V90"/><path class="b" d="M52 28 56 52"/><path class="l" d="M56 52 78 56 84 64"/><path class="l" d="M56 52 50 72 46 88"/><circle class="h" cx="52" cy="18" r="8.5"/><path class="acc" d="M56 34 68 40 78 44"/>',
  dip: '<path class="gnd" d="M6 89H114"/><path class="gnd" d="M78 68H114V90"/><path class="b" d="M54 44 58 66"/><path class="l" d="M58 66 34 70 36 86"/><path class="l" d="M36 86H48"/><circle class="h" cx="48" cy="34" r="8.5"/><path class="acc" d="M54 44 66 58 84 68"/>',
  arm_circle: '<path class="b" d="M60 26 60 56"/><path class="l" d="M60 56 48 72 40 88"/><path class="l" d="M60 56 72 72 80 88"/><circle class="h" cx="60" cy="16" r="8.5"/><path class="acc" d="M54 34 36 40 20 42"/><path class="l" d="M66 34 84 40 100 42"/><path class="acc dash" d="M20 42a17 17 0 0 1 8-15"/><path class="l dash" d="M100 42a17 17 0 0 0-8-15"/>',
  pike: '<path class="gnd" d="M6 89H114"/><path class="b" d="M40 62 62 42"/><path class="l" d="M62 42 88 68 100 87"/><path class="l" d="M26 87 40 62"/><circle class="h" cx="34" cy="70" r="8.5"/><path class="acc" d="M26 87 36 66"/>',
  bear: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 68 66 62"/><path class="l" d="M66 62 72 78 78 87"/><path class="l" d="M30 87 34 68"/><circle class="h" cx="26" cy="62" r="8.5"/><path class="acc" d="M30 87 44 70"/>',
  jack: '<path class="gnd" d="M6 89H114"/><path class="b" d="M60 24 60 54"/><path class="l" d="M60 54 46 70 34 88"/><circle class="h" cx="60" cy="14" r="8.5"/><path class="acc" d="M56 32 44 20 32 8"/><path class="l" d="M64 32 76 20 88 8"/><path class="acc" d="M60 54 74 70 86 88"/>',
  climber: '<path class="gnd" d="M6 89H114"/><path class="b" d="M34 66 66 70"/><path class="l" d="M66 70 86 78 100 86"/><path class="l" d="M30 87 34 66"/><circle class="h" cx="26" cy="60" r="8.5"/><path class="acc" d="M66 70 52 76 44 84"/>',
  burpee: '<path class="gnd" d="M6 89H114"/><path class="b" d="M50 54 58 74"/><path class="l" d="M58 74 70 82 82 88"/><circle class="h" cx="44" cy="46" r="8.5"/><path class="acc" d="M50 54 34 70 26 86"/><path class="acc dash" d="M40 38q10-12 24-10"/>'
};
  /* ---- صور التمارين: خريطة من manifest.json (٩٠ وضعية، ملفات webp محلية) ---- */
var WO_IMG = {
  "chest-beg-1": "chest-beg-1-wall_pushup.webp",
  "chest-beg-2": "chest-beg-2-knee_pushup.webp",
  "chest-beg-3": "chest-beg-3-incline.webp",
  "chest-beg-4": "chest-beg-4-wide_pushup.webp",
  "chest-beg-5": "chest-beg-5-palm_press.webp",
  "chest-mid-1": "chest-mid-1-pushup.webp",
  "chest-mid-2": "chest-mid-2-wide_pushup.webp",
  "chest-mid-3": "chest-mid-3-pushup.webp",
  "chest-mid-4": "chest-mid-4-pushup.webp",
  "chest-mid-5": "chest-mid-5-floor_fly.webp",
  "chest-adv-1": "chest-adv-1-pushup.webp",
  "chest-adv-2": "chest-adv-2-pushup.webp",
  "chest-adv-3": "chest-adv-3-wide_pushup.webp",
  "chest-adv-4": "chest-adv-4-pushup.webp",
  "chest-adv-5": "chest-adv-5-plank_updown.webp",
  "abs-beg-1": "abs-beg-1-crunch.webp",
  "abs-beg-2": "abs-beg-2-leg_raise.webp",
  "abs-beg-3": "abs-beg-3-dead_bug.webp",
  "abs-beg-4": "abs-beg-4-plank.webp",
  "abs-beg-5": "abs-beg-5-heel_tap.webp",
  "abs-mid-1": "abs-mid-1-situp.webp",
  "abs-mid-2": "abs-mid-2-bicycle.webp",
  "abs-mid-3": "abs-mid-3-leg_raise.webp",
  "abs-mid-4": "abs-mid-4-plank.webp",
  "abs-mid-5": "abs-mid-5-side_plank.webp",
  "abs-adv-1": "abs-adv-1-vup.webp",
  "abs-adv-2": "abs-adv-2-russian_twist.webp",
  "abs-adv-3": "abs-adv-3-hollow.webp",
  "abs-adv-4": "abs-adv-4-side_plank.webp",
  "abs-adv-5": "abs-adv-5-hollow.webp",
  "back-beg-1": "back-beg-1-superman.webp",
  "back-beg-2": "back-beg-2-bird_dog.webp",
  "back-beg-3": "back-beg-3-wall_pushup.webp",
  "back-beg-4": "back-beg-4-superman.webp",
  "back-beg-5": "back-beg-5-superman.webp",
  "back-mid-1": "back-mid-1-superman.webp",
  "back-mid-2": "back-mid-2-bird_dog.webp",
  "back-mid-3": "back-mid-3-superman.webp",
  "back-mid-4": "back-mid-4-superman.webp",
  "back-mid-5": "back-mid-5-reverse_plank.webp",
  "back-adv-1": "back-adv-1-superman.webp",
  "back-adv-2": "back-adv-2-bird_dog.webp",
  "back-adv-3": "back-adv-3-superman.webp",
  "back-adv-4": "back-adv-4-reverse_plank.webp",
  "back-adv-5": "back-adv-5-superman.webp",
  "legs-beg-1": "legs-beg-1-squat.webp",
  "legs-beg-2": "legs-beg-2-calf.webp",
  "legs-beg-3": "legs-beg-3-bridge.webp",
  "legs-beg-4": "legs-beg-4-wall_sit.webp",
  "legs-beg-5": "legs-beg-5-lunge.webp",
  "legs-mid-1": "legs-mid-1-squat.webp",
  "legs-mid-2": "legs-mid-2-lunge.webp",
  "legs-mid-3": "legs-mid-3-bridge.webp",
  "legs-mid-4": "legs-mid-4-wall_sit.webp",
  "legs-mid-5": "legs-mid-5-step_up.webp",
  "legs-adv-1": "legs-adv-1-jump_squat.webp",
  "legs-adv-2": "legs-adv-2-jump_squat.webp",
  "legs-adv-3": "legs-adv-3-squat.webp",
  "legs-adv-4": "legs-adv-4-squat.webp",
  "legs-adv-5": "legs-adv-5-squat.webp",
  "arms-beg-1": "arms-beg-1-arm_circle.webp",
  "arms-beg-2": "arms-beg-2-wall_pushup.webp",
  "arms-beg-3": "arms-beg-3-dip.webp",
  "arms-beg-4": "arms-beg-4-palm_press.webp",
  "arms-beg-5": "arms-beg-5-plank.webp",
  "arms-mid-1": "arms-mid-1-dip.webp",
  "arms-mid-2": "arms-mid-2-knee_pushup.webp",
  "arms-mid-3": "arms-mid-3-pike.webp",
  "arms-mid-4": "arms-mid-4-plank_updown.webp",
  "arms-mid-5": "arms-mid-5-arm_circle.webp",
  "arms-adv-1": "arms-adv-1-dip.webp",
  "arms-adv-2": "arms-adv-2-pike.webp",
  "arms-adv-3": "arms-adv-3-plank_updown.webp",
  "arms-adv-4": "arms-adv-4-dip.webp",
  "arms-adv-5": "arms-adv-5-pike.webp",
  "full-beg-1": "full-beg-1-jack.webp",
  "full-beg-2": "full-beg-2-bear.webp",
  "full-beg-3": "full-beg-3-squat.webp",
  "full-beg-4": "full-beg-4-climber.webp",
  "full-beg-5": "full-beg-5-burpee.webp",
  "full-mid-1": "full-mid-1-jack.webp",
  "full-mid-2": "full-mid-2-burpee.webp",
  "full-mid-3": "full-mid-3-climber.webp",
  "full-mid-4": "full-mid-4-bear.webp",
  "full-mid-5": "full-mid-5-burpee.webp",
  "full-adv-1": "full-adv-1-burpee.webp",
  "full-adv-2": "full-adv-2-jack.webp",
  "full-adv-3": "full-adv-3-climber.webp",
  "full-adv-4": "full-adv-4-bear.webp",
  "full-adv-5": "full-adv-5-jump_squat.webp",
};
function poseKey(muscle, level, idx) { return muscle + '-' + level + '-' + idx; }
function poseImg(muscle, level, idx, cls) {
  var f = WO_IMG[poseKey(muscle, level, idx)];
  if (!f) return poseFig('plank', cls);
  return '<img class="' + (cls || '') + '" src="workout/' + f + '" alt="" width="400" height="480" loading="lazy" decoding="async">';
}
function poseFig(id, cls) {
  var body = POSES[id] || POSES.plank;
  return '<svg class="' + (cls || '') + '" viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
}

  /* ---- بيانات التمارين ---- */
/* ============================================================================
   بيانات قسم التمرين — مكتوبة عندنا بالكامل (أسماء، عدّات، شرح، أخطاء شائعة)
   t: 'reps' = عدّات | 'time' = ثواني
   v: القيمة (عدّة أو ثانية) · r: عدد الجولات · rest: الراحة بين الجولات (ثانية)
   ========================================================================== */
var WO_DATA = {
  levels: [
    { id: 'beg', name: 'مبتدئ', note: 'حركات بسيطة على الأرض، من غير قفز' },
    { id: 'mid', name: 'متوسط', note: 'جولات أطول وحركات مركّبة' },
    { id: 'adv', name: 'متقدم', note: 'شغل أسرع وأصعب على نفس وزن الجسم' }
  ],
  muscles: [
    {
      id: 'chest', name: 'الصدر', sub: 'دفع وفتح الصدر', pose: 'pushup',
      ex: {
        beg: [
          { n: 'الضغط على الحائط', t: 'reps', v: 12, r: 3, rest: 30, p: 'wall_pushup', how: 'قف على بعد خطوة من الحيطة وحط كفّيك على مستوى كتافك. اثني دراعيك ببطء لحد ما صدرك يقرب من الحيطة، وارجع لتحت.', err: 'ما تخلّيش وسطك ينزل الأول؛ الصدر هو اللي يقرّب من الحيطة.' },
          { n: 'الضغط على الرُكب', t: 'reps', v: 10, r: 3, rest: 30, p: 'knee_pushup', how: 'ارتكز على كفّيك ورُكبك، وضهرك على خط مستقيم من الكتف للرُكبة. انزل بصدرك لحد ما كوعك يوصل ٩٠ درجة واطلع.', err: 'رفع الوسط لفوق أو نزول الراس قبل الصدر.' },
          { n: 'ضغط مائل على كرسي', t: 'reps', v: 10, r: 3, rest: 30, p: 'incline', how: 'حط كفّيك على حرف كرسي ثابت أو ترابيزة، وجسمك ممدود على خط واحد. انزل بصدرك ناحية الحرف واطلع.', err: 'الكرسي لازم يكون ثابت ومتتحركش؛ ما تحطّش إيدك على حرف هزّاز.' },
          { n: 'ضغط واسع على الرُكب', t: 'reps', v: 8, r: 3, rest: 30, p: 'wide_pushup', how: 'نفس الضغط على الرُكب بس إيديك أوسع من كتافك شوية، والنزول أبطأ.', err: 'توسيع الإيد أوي بيحمّل الكتف؛ خليك في حدود جسمك.' },
          { n: 'ضغط الكفّين الثابت', t: 'time', v: 20, r: 3, rest: 30, p: 'palm_press', how: 'حط كفّيك قدام صدرك وصوابعك لفوق، واضغط بكفّيك في بعض بأقصى قوة ٢٠ ثانية، وبعدها ارتخي.', err: 'حبس النفس؛ خُد نفس طبيعي وانت بتضغط.' }
        ],
        mid: [
          { n: 'الضغط العادي', t: 'reps', v: 12, r: 3, rest: 30, p: 'pushup', how: 'كفّيك تحت كتافك بالظبط، وجسمك خط واحد من الراس للكعب. انزل بصدرك لحد ما كوعك يوصل ٩٠ درجة، واطلع بقوة.', err: 'فتح الكوع للخارج أوي؛ خليه أقرب للجسم.' },
          { n: 'الضغط الواسع', t: 'reps', v: 10, r: 3, rest: 30, p: 'wide_pushup', how: 'إيديك أوسع من كتافك بحوالي شبر، وانزل ببطء لحد ما تحس بشد في الصدر، واطلع.', err: 'النزول السريع بيفقدك التحكم ويضغط على الكتف.' },
          { n: 'الضغط البطيء', t: 'reps', v: 8, r: 3, rest: 30, p: 'pushup', how: 'انزل في ٣ ثواني واطلع في ثانية واحدة. العد البطيء بيخلي العضلة تشتغل أكتر.', err: 'الاستعجال في النزول؛ النزول هو اللي بيفرق.' },
          { n: 'الضغط مع وقفة', t: 'reps', v: 8, r: 3, rest: 30, p: 'pushup', how: 'انزل ووقّف ثانيتين وانت تحت، وبعدها اطلع. الوقفة بتقوّي أكتر في أول الحركة.', err: 'نزول الوسط أو رفع المؤخرة وانت واقف تحت.' },
          { n: 'فتح الصدر أرضي', t: 'reps', v: 12, r: 3, rest: 30, p: 'floor_fly', how: 'استلقي على ضهرك وافتح دراعيك للجنبين وارفعهم لفوق شوية، واضغط صدرك وقرّب إيديك في بعض ببطء.', err: 'ثني الكوع أوي؛ خليه مفرود تقريبًا.' }
        ],
        adv: [
          { n: 'الضغط الدايموند', t: 'reps', v: 10, r: 3, rest: 30, p: 'pushup', how: 'قرّب إيديك تحت صدرك وخلي الصوابع والكفّين يعملوا شكل مثلث. انزل بصدرك ناحية إيديك واطلع.', err: 'فتح الكوع للجنب في الحركة دي؛ لازم يفضلوا قريبين من الجسم.' },
          { n: 'الضغط الانفجاري', t: 'reps', v: 8, r: 3, rest: 30, p: 'pushup', how: 'انزل عادي وبعدين اطلع بقوة تخلي كفّيك يسيبوا الأرض لحظة. انزل بهدوء وامتص الأرض بكوع مرن.', err: 'النزول بإيد مفرودة على الأرض؛ دا بيحمّل الرسغ والكوع.' },
          { n: 'ضغط آرتشر', t: 'reps', v: 8, r: 3, rest: 30, p: 'wide_pushup', how: 'إيدك اليمين بعيدة على الجنب وإيدك الشمال تحت كتفك. انزل ناحية الإيد القريبة، واطلع، وبدّل الناحية كل جولة.', err: 'لف الوسط؛ خلي جسمك مواجه للأرض طول الحركة.' },
          { n: 'الضغط بقدم مرفوعة', t: 'reps', v: 8, r: 3, rest: 30, p: 'pushup', how: 'ارفع رجل واحدة لفوق وسيبها مرفوعة، وانزل واطلع عادي، وبدّل الرجل في الجولة اللي بعدها.', err: 'الوسط ينزل أو يلف عشان يعوّض الرجل المرفوعة.' },
          { n: 'بلانك مع دفع', t: 'time', v: 30, r: 3, rest: 30, p: 'plank_updown', how: 'من وضع الكوع، ارفع نفسك على كفّ واحد وبعدين التاني، وارجع للكوع بالتبادل لـ٤٠ ثانية.', err: 'تحريك الوسط مع كل رفعة؛ خليه ثابت كأنك على حبل مشدود.' }
        ]
      }
    },
    {
      id: 'abs', name: 'البطن', sub: 'وسط مشدود وثبات', pose: 'crunch',
      ex: {
        beg: [
          { n: 'الكرانش', t: 'reps', v: 12, r: 3, rest: 30, p: 'crunch', how: 'استلقي على ضهرك واثني رُكبك، وحط إيديك جنب راسك. ارفع كتافك عن الأرض بضغط البطن وارجع ببطء.', err: 'شد الرقبة بإيديك؛ الإيدين سند خفيف بس.' },
          { n: 'رفع الرجلين المثني', t: 'reps', v: 10, r: 3, rest: 30, p: 'leg_raise', how: 'استلقي على ضهرك وإيديك جنبك، وارفع رجليك المثنيين لحد ما رُكبك تبقى فوق وسطك، وارجع من غير ما تلمس الأرض.', err: 'رفع الوسط عن الأرض بدل ما البطن هي اللي تشتغل.' },
          { n: 'ديد باج', t: 'reps', v: 10, r: 3, rest: 30, p: 'dead_bug', how: 'استلقي على ضهرك وارفع إيد واحدة لفوق ورجل واحدة مثنية. مد الإيد والرجل المعاكسين ببطء وارجع، وبدّل.', err: 'نزول الضهر لتحت لأقصى درجة؛ خلي أسفل ضهرك لازق في الأرض.' },
          { n: 'بلانك على الرُكب', t: 'time', v: 20, r: 3, rest: 30, p: 'plank', how: 'ارتكز على كوعك ورُكبك، وضهرك مستقيم، واسحب بطنك لجوه وانت واخد نفس طبيعي.', err: 'رفع المؤخرة لفوق أو تنزيل الوسط لتحت.' },
          { n: 'لمس الكعبين', t: 'reps', v: 16, r: 3, rest: 30, p: 'heel_tap', how: 'استلقي واثني رُكبك، وارفع كتافك شوية، ولمس كعبك اليمين بإيدك اليمين والكعب الشمال بالشمال بالتبادل.', err: 'السرعة من غير شد البطن؛ الحركة من الجنب مش من الرقبة.' }
        ],
        mid: [
          { n: 'السيت أب', t: 'reps', v: 12, r: 3, rest: 30, p: 'situp', how: 'استلقي واثني رُكبك وثبّت رجليك، واطلع بجسمك لفوق بضغط البطن، وانزل ببطء.', err: 'شد الرقبة أو استخدام الزخم برمي الجسم لفوق.' },
          { n: 'الدراجة الهوائية', t: 'reps', v: 20, r: 3, rest: 30, p: 'bicycle', how: 'استلقي وارفع رجليك، وقرّب كوعك اليمين من رُكبتك الشمال وانت مادّ الرجل التانية، وبدّل.', err: 'لف الكوع للجنب بدل ما تقرّبه من الرُكبة.' },
          { n: 'رفع الرجلين المستقيم', t: 'reps', v: 12, r: 3, rest: 30, p: 'leg_raise', how: 'استلقي وإيديك جنبك أو تحت وسطك، وارفع رجليك المفرودتين لفوق وارجع ببطء من غير ما تلمس الأرض.', err: 'رفع الوسط لفوق مع كل رفعة؛ خلي الضهر ملزوق.' },
          { n: 'البلانك', t: 'time', v: 30, r: 3, rest: 30, p: 'plank', how: 'ارتكز على كوعك وأطراف صوابع رجلك، وجسمك خط واحد. اسحب بطنك لجوه وابقى ثابت.', err: 'نزول الوسط للأرض أو حبس النفس.' },
          { n: 'البلانك الجانبي', t: 'time', v: 30, r: 3, rest: 30, p: 'side_plank', how: 'ارتكز على كوعك من الجنب، وارفع وسطك لفوق لحد ما جسمك يبقى خط واحد، وابقى ثابت. بدّل الناحية كل جولة.', err: 'نزول الوسط أو لف الكتف للأمام.' }
        ],
        adv: [
          { n: 'في أب', t: 'reps', v: 12, r: 3, rest: 30, p: 'vup', how: 'استلقي وارفع رجليك وإيديك في نفس الوقت لحد ما تلمس صوابعك، وانزل ببطء من غير ما تلمس الأرض.', err: 'الاعتماد على الزخم؛ الحركة تبقى بتحكم من البطن.' },
          { n: 'اللفة الروسية', t: 'reps', v: 20, r: 3, rest: 30, p: 'russian_twist', how: 'اقعد وارفع رجليك شوية، ولف جسمك يمين وشمال وإيديك مع بعض. عدّة على كل ناحية.', err: 'لف الدراعين بس من غير لف الوسط.' },
          { n: 'هولوك هولد', t: 'time', v: 30, r: 3, rest: 30, p: 'hollow', how: 'استلقي على ضهرك، واضغط أسفل ضهرك في الأرض، وارفع كتافك ورجليك شوية وابقى ثابت.', err: 'رفع الضهر عن الأرض؛ لو حسيت بألم نزّل رجليك شوية.' },
          { n: 'بلانك جانبي مع نزول', t: 'reps', v: 12, r: 3, rest: 30, p: 'side_plank', how: 'من البلانك الجانبي على الكوع، نزّل وسطك لتحت واطلع تاني بضغط الجنب. ١٢ عدّة وبدّل الناحية.', err: 'لف الجسم للخلف؛ خليه مواجه للجنب طول الوقت.' },
          { n: 'هولوك روك', t: 'time', v: 30, r: 3, rest: 30, p: 'hollow', how: 'من وضع الهولوك، اتأرجح لقدام ولورا ببطء من غير ما تفقد شد البطن.', err: 'التأرجح السريع والضهر مشدود؛ لو ضهرك بيوجعك ارجع للهولوك الثابت.' }
        ]
      }
    },
    {
      id: 'back', name: 'الظهر', sub: 'سحب وتقويم القوام', pose: 'superman',
      ex: {
        beg: [
          { n: 'سوبرمان', t: 'reps', v: 12, r: 3, rest: 30, p: 'superman', how: 'استلقي على بطنك وإيديك ممدودين لقدام، وارفع إيديك ورجليك عن الأرض في نفس الوقت، وارجع ببطء.', err: 'رفع الراس لفوق أوي؛ خلي نظرك للأرض.' },
          { n: 'طائر الكلب', t: 'reps', v: 10, r: 3, rest: 30, p: 'bird_dog', how: 'ارتكز على إيديك ورُكبك، ومد إيدك اليمين ورجلك الشمال على خط واحد مع ضهرك، وارجع وبدّل.', err: 'لف الوسط أو رفع الرجل أعلى من الضهر.' },
          { n: 'ملاك الحيطة', t: 'reps', v: 12, r: 3, rest: 30, p: 'wall_pushup', how: 'قف وضهرك للحيطة وإيديك على الحيطة، وارفعهم لفوق وهم لازقين فيها، وارجع ببطء.', err: 'بُعد الضهر عن الحيطة؛ خلي أسفل ضهرك قريب.' },
          { n: 'ملاك الثلج العكسي', t: 'reps', v: 12, r: 3, rest: 30, p: 'superman', how: 'استلقي على بطنك، وارفع إيديك شوية وحرّكهم من تحت لفوق زي ما بترسم ملاك في التلج.', err: 'رفع الصدر عن الأرض أوي مع الحركة.' },
          { n: 'سوبرمان ثابت', t: 'time', v: 20, r: 3, rest: 30, p: 'superman', how: 'ارفع إيديك ورجليك وابقى ثابت ٢٠ ثانية مع نفس طبيعي، وبعدها ارتخي.', err: 'حبس النفس أو شد الرقبة لفوق.' }
        ],
        mid: [
          { n: 'سوبرمان ثابت طويل', t: 'time', v: 30, r: 3, rest: 30, p: 'superman', how: 'نفس السوبرمان بس ثابت ٣٠ ثانية، وبطنك مشدودة ومش بتلمس الأرض.', err: 'الاستناد على الرجلين بس ورفع الإيد قليل.' },
          { n: 'طائر الكلب البطيء', t: 'reps', v: 10, r: 3, rest: 30, p: 'bird_dog', how: 'مد الإيد والرجل المعاكسين في ٣ ثواني، ووقّف ثانية، وارجع في ٣ ثواني. العدّة بطيئة عن قصد.', err: 'هز الوسط مع كل حركة؛ ثبّت وسطك الأول.' },
          { n: 'سحب الذراعين للأمام', t: 'reps', v: 12, r: 3, rest: 30, p: 'superman', how: 'استلقي على بطنك وارفع إيديك، واسحب كوعك للجنب زي ما بتسحب حاجة ناحيتك، وارجع.', err: 'رفع الكتفين ناحية الودان.' },
          { n: 'واي تي دبليو أرضي', t: 'reps', v: 10, r: 3, rest: 30, p: 'superman', how: 'استلقي على بطنك وارفع إيديك في شكل Y وبعدها T وبعدها W، ١٠ عدّات لكل شكل.', err: 'الحركة بسرعة من غير ما تحس بعضلات الضهر العليا.' },
          { n: 'بلانك عكسي', t: 'time', v: 30, r: 3, rest: 30, p: 'reverse_plank', how: 'اقعد وارتكز على إيديك من ورا، وارفع وسطك لفوق لحد ما جسمك يبقى خط واحد.', err: 'نزول الوسط أو لف الراس للخلف.' }
        ],
        adv: [
          { n: 'سوبرمان بنبضات', t: 'reps', v: 20, r: 3, rest: 30, p: 'superman', how: 'ارفع إيديك ورجليك واعمل نبضات صغيرة لفوق ولتحت ٢٠ مرة من غير ما تلمس الأرض.', err: 'النزول الكامل بين النبضات؛ خليك مرفوع طول الوقت.' },
          { n: 'طائر الكلب مع كرانش', t: 'reps', v: 12, r: 3, rest: 30, p: 'bird_dog', how: 'من وضع طائر الكلب، قرّب كوعك ورُكبتك المعاكسين تحت وسطك، وبعدها مدّهم تاني.', err: 'لف الجسم بالكامل بدل ما تقرّب الكوع والرُكبة.' },
          { n: 'السابح', t: 'time', v: 30, r: 3, rest: 30, p: 'superman', how: 'استلقي على بطنك، وارفع إيديك ورجليك وحرّكهم بالتبادل زي السابح لـ٣٠ ثانية.', err: 'رفع الراس لفوق لمتابعة الحركة.' },
          { n: 'بلانك عكسي بقدم واحدة', t: 'time', v: 25, r: 3, rest: 30, p: 'reverse_plank', how: 'من البلانك العكسي، ارفع رجل واحدة شوية وابقى ثابت، وبدّل الرجل في الجولة الجاية.', err: 'نزول الوسط لما ترفع الرجل.' },
          { n: 'سوبرمان دبليو', t: 'reps', v: 12, r: 3, rest: 30, p: 'superman', how: 'ارفع إيديك ورجليك، ولف كوعك للجنب وضغط كتفك للخلف كأنك بتقرّب لوح كتفيك، وارجع.', err: 'تقريب الإيد لبعضها بدل ما تضغط الكتف للخلف.' }
        ]
      }
    },
    {
      id: 'legs', name: 'الرجل', sub: 'أرجل وأرداف قوية', pose: 'squat',
      ex: {
        beg: [
          { n: 'سكوات على الكرسي', t: 'reps', v: 12, r: 3, rest: 30, p: 'squat', how: 'قف قدام كرسي، وارجع وسطك لورا لحد ما تقعد بخفة على الكرسي وتقوم تاني من غير ما تستخدم إيديك.', err: 'النزول بضهرك لقدام؛ خلي صدرك مفتوح.' },
          { n: 'رفع السمانة', t: 'reps', v: 20, r: 3, rest: 30, p: 'calf', how: 'قف مستوي وإيديك جنبك، وارفع كعبك لفوق على أطراف صوابعك، وارجع ببطء.', err: 'الارتداد السريع؛ اطلع ببطء ووقّف ثانية فوق.' },
          { n: 'جسر الأرداف', t: 'reps', v: 12, r: 3, rest: 30, p: 'bridge', how: 'استلقي على ضهرك واثني رُكبك، وارفع وسطك لفوق بضغط الأرداف، وارجع ببطء.', err: 'الرفع بالضهر بدل الأرداف؛ اضغط الأرداف في الآخر.' },
          { n: 'وقفة الحيطة', t: 'time', v: 20, r: 3, rest: 30, p: 'wall_sit', how: 'حط ضهرك على الحيطة وانزل لحد ما رُكبك تبقى ٩٠ درجة، وابقى ثابت.', err: 'الرُكبة تعدّي صوابع رجلك؛ خلي السمانة عمودية.' },
          { n: 'طعن ثابت', t: 'reps', v: 8, r: 3, rest: 30, p: 'lunge', how: 'خطوة لقدام، وانزل برُكبتك الورا ناحية الأرض، واطلع. ٨ عدّات لكل رجل.', err: 'نزول الرُكبة الأمامية لجوه ناحية الصوابع.' }
        ],
        mid: [
          { n: 'السكوات', t: 'reps', v: 15, r: 3, rest: 30, p: 'squat', how: 'قف بفتحة كتفك، وانزل لورا كأنك بتقعد على كرسي لحد ما فخدك يبقى موازي للأرض، واطلع.', err: 'نزول الكعب عن الأرض أو ضم الرُكب للداخل.' },
          { n: 'طعن عكسي', t: 'reps', v: 10, r: 3, rest: 30, p: 'lunge', how: 'خطوة لورا، وانزل برُكبتك الورا ناحية الأرض وارجع. ١٠ لكل رجل.', err: 'الميل بالجسم لقدام؛ خلي صدرك مستقيم.' },
          { n: 'جسر الأرداف بقدم واحدة', t: 'reps', v: 10, r: 3, rest: 30, p: 'bridge', how: 'استلقي وارفع رجل واحدة لفوق، وارفع وسطك بالرجل التانية، وانزل ببطء. ١٠ لكل رجل.', err: 'لف الوسط؛ خلي الحوض مستوي.' },
          { n: 'وقفة الحيطة الطويلة', t: 'time', v: 30, r: 3, rest: 30, p: 'wall_sit', how: 'نفس وقفة الحيطة بس ٤٠ ثانية، والوزن على كعبك مش على صوابعك.', err: 'حبس النفس؛ خُد نفس منتظم.' },
          { n: 'الصعود على درجة', t: 'reps', v: 10, r: 3, rest: 30, p: 'step_up', how: 'حط رجل على درجة أو سلم ثابت، واطلع بضغط الرجل دي من غير ما تدفع بالرجل التانية. ١٠ لكل رجل.', err: 'الدفع بالرجل اللي تحت؛ خلي الرجل اللي فوق هي اللي تشتغل.' }
        ],
        adv: [
          { n: 'سكوات بالقفز', t: 'reps', v: 12, r: 3, rest: 30, p: 'jump_squat', how: 'انزل سكوات وبعدين اقفز لفوق بأقصى قوة، وانزل بهدوء على رجلك وارجع سكوات.', err: 'النزول برجل مفرودة؛ لازم تمتص الأرض برُكبة مرنة.' },
          { n: 'طعن بالقفز', t: 'reps', v: 10, r: 3, rest: 30, p: 'jump_squat', how: 'من وضع الطعن، اقفز وبدّل الرجلين في الهوا، وانزل في طعن تاني.', err: 'القفزة العالية من غير تحكم في النزول.' },
          { n: 'سكوات بقدم واحدة', t: 'reps', v: 6, r: 3, rest: 30, p: 'squat', how: 'قف على رجل واحدة وإيدك ماسكة في كرسي للسند، وانزل ببطء لأقصى ما تقدر واطلع. ٦ لكل رجل.', err: 'نزول سريع مع الاعتماد الكامل على الكرسي.' },
          { n: 'سكوات ثابت مع نبضات', t: 'time', v: 30, r: 3, rest: 30, p: 'squat', how: 'انزل لوضع السكوات وابقى ثابت، واعمل نبضات صغيرة لفوق ولتحت لـ٤٠ ثانية.', err: 'الطلوع لفوق خالص بين النبضات.' },
          { n: 'سكوات واسع', t: 'reps', v: 15, r: 3, rest: 30, p: 'squat', how: 'قف بفتحة أوسع من كتافك وصوابعك للجنب، وانزل لورا مع فتح الرُكب للجنب، واطلع بضغط الأرداف.', err: 'ضم الرُكب للداخل وقت النزول.' }
        ]
      }
    },
    {
      id: 'arms', name: 'الذراع', sub: 'بايسبس وترايسبس وكتف', pose: 'arm_circle',
      ex: {
        beg: [
          { n: 'دوائر الذراعين', t: 'time', v: 30, r: 3, rest: 30, p: 'arm_circle', how: 'قف وافتح إيديك للجنب، ولفهم في دوائر صغيرة لـ١٥ ثانية، وبعدين كبيرة لـ١٥ ثانية.', err: 'رفع الكتفين لفوق مع الحركة؛ خليهم مرتخيين.' },
          { n: 'ضغط ثلاثي على الحائط', t: 'reps', v: 12, r: 3, rest: 30, p: 'wall_pushup', how: 'حط كفّيك على الحيطة أضيق من كتافك، واثني كوعك وانزل بجسمك، واطلع بضغط الترايسبس.', err: 'فتح الكوع للجنب؛ خليه ملزوق في جسمك.' },
          { n: 'غطس الكرسي', t: 'reps', v: 8, r: 3, rest: 30, p: 'dip', how: 'حط كفّيك على حرف كرسي ثابت وضهرك ليه، وانزل بجسمك بثني الكوع، واطلع بضغط الترايسبس.', err: 'نزول الكتف لفوق ناحية الودان.' },
          { n: 'ثبات البايسبس', t: 'time', v: 20, r: 3, rest: 30, p: 'palm_press', how: 'حط كفّ تحت الكف التاني واضغط لفوق وأسفل بأقصى قوة ٢٠ ثانية، وبدّل الإيد.', err: 'الضغط بزاوية غلط؛ خلي الإيد قدام صدرك.' },
          { n: 'لمس الكتفين', t: 'reps', v: 12, r: 3, rest: 30, p: 'plank', how: 'من وضع البلانك على الرُكب، ارفع إيد ولمس الكتف التاني، وارجع وبدّل. ١٢ عدّة.', err: 'لف الوسط مع كل لمسة.' }
        ],
        mid: [
          { n: 'غطس الكرسي المتقدم', t: 'reps', v: 12, r: 3, rest: 30, p: 'dip', how: 'نفس الغطس بس جسمك أبعد شوية عن الكرسي، وانزل أعمق مع الحفاظ على الكتف لتحت.', err: 'النزول لدرجة بتوجع الكتف؛ خليك في مدى مريح.' },
          { n: 'الضغط الدايموند على الرُكب', t: 'reps', v: 8, r: 3, rest: 30, p: 'knee_pushup', how: 'قرّب إيديك تحت صدرك في شكل مثلث، ومن وضع الرُكب انزل واطلع بضغط الترايسبس.', err: 'توسيع الكوع للجنب.' },
          { n: 'بايك بوش أب', t: 'reps', v: 8, r: 3, rest: 30, p: 'pike', how: 'ارفع وسطك لفوق في وضع مقلوب V، وانزل براسك ناحية الأرض بثني الكوع، واطلع.', err: 'نزول الراس بسرعة من غير تحكم.' },
          { n: 'بلانك أب داون', t: 'reps', v: 10, r: 3, rest: 30, p: 'plank_updown', how: 'من وضع الكوع، اطلع على كفّ واحد وبعدين التاني، وارجع للكوع بالتبادل. ١٠ عدّات.', err: 'تأرجح الوسط يمين وشمال.' },
          { n: 'دوائر الذراعين الكبيرة', t: 'time', v: 30, r: 3, rest: 30, p: 'arm_circle', how: 'إيديك مفرودة للجنب، ولف دوائر كبيرة ببطء ٢٠ ثانية في كل اتجاه.', err: 'السرعة في الدوائر الكبيرة؛ بتشد مفصل الكتف.' }
        ],
        adv: [
          { n: 'غطس بأرجل ممدودة', t: 'reps', v: 12, r: 3, rest: 30, p: 'dip', how: 'حط رجليك ممدودة لقدام وارتكز على الكرسي، وانزل واطلع بضغط الترايسبس.', err: 'نزول الكتف للأمام؛ خليه في خط مع الجسم.' },
          { n: 'بايك بوش أب عميق', t: 'reps', v: 10, r: 3, rest: 30, p: 'pike', how: 'بايك بوش أب مع نزول أعمق ووقفة ثانية تحت، واطلع بقوة.', err: 'الاستناد على الراس بدل الكفّين.' },
          { n: 'بلانك أب داون سريع', t: 'time', v: 30, r: 3, rest: 30, p: 'plank_updown', how: 'نفس البلانك أب داون بس بإيقاع أسرع ٤٠ ثانية، والوسط ثابت.', err: 'فقدان شد البطن مع السرعة.' },
          { n: 'ثبات ثلاثي الرؤوس', t: 'time', v: 30, r: 3, rest: 30, p: 'dip', how: 'من وضع الغطس، انزل نص الطريق وابقى ثابت ٣٠ ثانية بضغط الترايسبس.', err: 'حبس النفس أو نزول الكتف لفوق.' },
          { n: 'ضغط الكتف المرفوع', t: 'reps', v: 8, r: 3, rest: 30, p: 'pike', how: 'حط رجليك على كرسي في وضع البايك، وانزل براسك ناحية الأرض واطلع.', err: 'تقويس الضهر؛ خليه مشدود.' }
        ]
      }
    },
    {
      id: 'full', name: 'كامل الجسم', sub: 'حرق سريع لكل الجسم', pose: 'jack',
      ex: {
        beg: [
          { n: 'جاك القفز البطيء', t: 'time', v: 30, r: 3, rest: 30, p: 'jack', how: 'افتح رجلك للجنب وارفع إيديك لفوق، وارجع لوضع البداية. الحركة هادية من غير قفز عالي.', err: 'نزول الرجلين على كعب واحد بقوة؛ انزل بهدوء.' },
          { n: 'مشي الدب', t: 'time', v: 20, r: 3, rest: 30, p: 'bear', how: 'ارتكز على إيديك ورجلك، وارفع رُكبك شوية عن الأرض، وامشي خطوتين لقدام وخطوتين لورا.', err: 'رفع الوسط أوي أو تنزيله؛ خليه ثابت.' },
          { n: 'سكوات مع رفع الذراعين', t: 'reps', v: 12, r: 3, rest: 30, p: 'squat', how: 'انزل سكوات وفي الطلوع ارفع إيديك لفوق مع ضغط الأرداف.', err: 'رفع الإيد بضهر مقوّس؛ خلي البطن مشدودة.' },
          { n: 'متسلق الجبال البطيء', t: 'time', v: 30, r: 3, rest: 30, p: 'climber', how: 'من وضع البلانك، قرّب رُكبة واحدة ناحية صدرك وارجعها، وبدّل ببطء.', err: 'رفع المؤخرة لفوق مع كل حركة.' },
          { n: 'بيربي مبسط', t: 'reps', v: 8, r: 3, rest: 30, p: 'burpee', how: 'انزل بكفّيك على الأرض، وارجع رجلك لورا في وضع بلانك، وارجعهم تاني وقف. من غير قفزة.', err: 'تسيب الوسط ينزل في وضع البلانك.' }
        ],
        mid: [
          { n: 'جاك القفز', t: 'time', v: 30, r: 3, rest: 30, p: 'jack', how: 'قفز خفيف مع فتح الرجلين ورفع الإيد فوق الراس، وبعدها رجوع لوضع البداية بإيقاع منتظم.', err: 'النزول برجل مفرودة على الأرض.' },
          { n: 'البيربي', t: 'reps', v: 10, r: 3, rest: 30, p: 'burpee', how: 'انزل بكفّيك، ارجع لبلانك، ارجع رجلك، وقف واقفز قفزة صغيرة.', err: 'قوس الضهر في وضع البلانك.' },
          { n: 'متسلق الجبال', t: 'time', v: 30, r: 3, rest: 30, p: 'climber', how: 'من البلانك، بدّل الرجلين بسرعة كأنك بتجري وانت على إيديك، والوسط ثابت.', err: 'الوسط يطلع وينزل مع كل تبديل.' },
          { n: 'مشي الدب للأمام', t: 'time', v: 30, r: 3, rest: 30, p: 'bear', how: 'من وضع الدب، امشي ٤ خطوات لقدام و٤ لورا من غير ما تلمس رُكبك الأرض.', err: 'خطوات صغيرة أوي؛ خلي الخطوة واضحة.' },
          { n: 'سكوات ثرو', t: 'reps', v: 10, r: 3, rest: 30, p: 'burpee', how: 'انزل بكفّيك للأرض، ارجع رجلك لورا وارجعها، وبعدين قف سكوات.', err: 'تسريع الحركة على حساب وضع الضهر.' }
        ],
        adv: [
          { n: 'بيربي كامل مع ضغط', t: 'reps', v: 12, r: 3, rest: 30, p: 'burpee', how: 'بيربي مع ضغط كامل في وضع البلانك، وقفزة في النهاية. ١٢ عدّة.', err: 'الضغط بوسط نازل أو رقبة مشدودة.' },
          { n: 'جاك القفز السريع', t: 'time', v: 30, r: 3, rest: 30, p: 'jack', how: 'جاك قفز بإيقاع سريع ٤٥ ثانية، وابقى محافظ على نفس منتظم.', err: 'فقدان الإيقاع والتنفس في آخر الجولة.' },
          { n: 'متسلق الجبال السريع', t: 'time', v: 30, r: 3, rest: 30, p: 'climber', how: 'متسلق جبال سريع ٤٥ ثانية، والكتف فوق الكف طول الوقت.', err: 'رفع المؤخرة أو نزول الوسط.' },
          { n: 'دب مع لمس الكتف', t: 'time', v: 30, r: 3, rest: 30, p: 'bear', how: 'من وضع الدب، المس كتفك التاني بإيدك بالتبادل من غير ما تلف وسطك.', err: 'لف الحوض مع كل لمسة.' },
          { n: 'بيربي وسكوات قافز', t: 'reps', v: 10, r: 3, rest: 30, p: 'jump_squat', how: 'بيربي، وبعد الوقوف اعمل سكوات قافز. ١٠ عدّات بإيقاع منتظم.', err: 'الاستعجال في النزول من القفزة.' }
        ]
      }
    }
  ]
};

  var W = { screen: 'muscles', muscle: 'chest', level: 'beg', open: -1, lastSession: null };
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return ar(Math.floor(sec / 60)) + ':' + ar(pad(sec % 60)); }
  function mins(sec) { return Math.max(1, Math.round(sec / 60)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var ST = { level: 'beg', muscle: 'chest', doneDays: {}, sessions: [], streak: 1 };
  function loadST() {
    try { var raw = localStorage.getItem('plan90.wo.v1'); if (raw) { var o = JSON.parse(raw); for (var k in o) if (o.hasOwnProperty(k)) ST[k] = o[k]; } } catch (e) { }
    try { if (typeof window.__p90streak === 'function') ST.streak = window.__p90streak() || 1; } catch (e) { }
  }
  function saveST() { try { localStorage.setItem('plan90.wo.v1', JSON.stringify(ST)); } catch (e) { } }
  var IC = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 4-2 5-2 8a2 2 0 004 0c0-1 0-2-.5-3 2 1.5 3.5 3.5 3.5 6a5 5 0 01-10 0c0-4 3-6 5-11z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 001.53.85l10-6.5a1 1 0 000-1.7l-10-6.5A1 1 0 008 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.4"/><rect x="13.5" y="5" width="4" height="14" rx="1.4"/></svg>',
    skip: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5.5v13a1 1 0 001.53.85L16 14v4a1 1 0 002 0V6a1 1 0 00-2 0v4L7.53 4.65A1 1 0 006 5.5z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 5.5v13a1 1 0 01-1.53.85L8 14v4a1 1 0 01-2 0V6a1 1 0 012 0v4l8.47-5.35A1 1 0 0118 5.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    rounds: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 12a8 8 0 108-8"/><path d="M4 4v4h4"/></svg>',
    rest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 12h4l2-4 3 8 2-4h7"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 2.6v2.3M12 19.1v2.3M4.3 4.3l1.7 1.7M18 18l1.7 1.7M2.6 12h2.3M19.1 12h2.3M4.3 19.7l1.7-1.7M18 6l1.7-1.7"/></svg>',
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 016.5 3H19v16H6.5A2.5 2.5 0 004 21.5z"/><path d="M8 7.5h7M8 11h5"/></svg>',
    sira: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10.4 5.1 8.3 4.4 4.5 4.5v12.9c3.8-.1 5.9.6 7.5 2.1 1.6-1.5 3.7-2.2 7.5-2.1V4.5c-3.8-.1-5.9.6-7.5 2.1z"/><path d="M12 6.6v12.9"/></svg>',
    hadith: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h9a2 2 0 012 2v12a2 2 0 012 2H8a2 2 0 01-2-2z"/><path d="M9 8h6M9 11.5h6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.5a3.2 3.2 0 010 5.6M17.5 14.4c2.1.7 3.5 2.7 3.5 5.6"/></svg>',
    quran: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H19v3H6.5"/><path d="M9 7.5h6M9 11h6"/></svg>'
  };

  var MUSCLES = WO_DATA.muscles, LEVELS = WO_DATA.levels;
  function muscleById(id) { for (var i = 0; i < MUSCLES.length; i++) if (MUSCLES[i].id === id) return MUSCLES[i]; return MUSCLES[0]; }
  function levelById(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i]; return LEVELS[0]; }
  function durOf(ex) { var d = ex.t === 'time' ? ex.v : ex.v * 3; return Math.min(d, 30); }
  function planTime(exs) {
    var t = 0;
    for (var i = 0; i < exs.length; i++) {
      t += exs[i].r * durOf(exs[i]) + (i < exs.length - 1 ? exs[i].r * exs[i].rest : (exs[i].r - 1) * exs[i].rest);
    }
    return t;
  }
  function totalRounds(exs) { var n = 0; for (var i = 0; i < exs.length; i++) n += exs[i].r; return n; }
  function planStats(mid, level) {
    var exs = muscleById(mid).ex[level], work = 0, rest = 0, rounds = 0;
    for (var i = 0; i < exs.length; i++) { rounds += exs[i].r; work += exs[i].r * durOf(exs[i]); rest += (i < exs.length - 1) ? exs[i].r * exs[i].rest : (exs[i].r - 1) * exs[i].rest; }
    return { exs: exs.length, rounds: rounds, work: work, rest: rest, total: work + rest };
  }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg; el.hidden = false;
    requestAnimationFrame(function () { el.classList.add('on'); });
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); setTimeout(function () { el.hidden = true; }, 220); }, 2200);
  }

  /* ---------- تمرين النهاردة ---------- */
  function suggested() {
    var day = Math.floor(new Date().setHours(0, 0, 0, 0) / 86400000);
    var m = MUSCLES[day % MUSCLES.length];
    return { muscle: m, level: ST.level || 'beg', exs: m.ex[ST.level || 'beg'] };
  }

  /* ---------- شاشة العضلات ---------- */
  function musclesView() {
    var sg = suggested(), exs = sg.exs, ps = planStats(sg.muscle.id, sg.level);
    var h = '<div class="sec" style="padding-top:4px;padding-bottom:12px">' +
      '<div class="sec-head" style="margin-bottom:0"><h2>التمرين</h2>' +
      '<span class="meta">' + ar(MUSCLES.length) + ' عضلات · ' + ar(LEVELS.length) + ' مستويات</span>' +
      '<button class="histbtn" data-act="history" aria-label="سجل التمرين">' + IC.chart + '</button></div></div>';

    h += '<div class="wo-hero">' + poseImg(sg.muscle.id, sg.level, 1, 'fig') +
      '<div class="kicker">تمرين النهاردة</div>' +
      '<h3>' + esc(sg.muscle.name) + ' · ' + esc(levelById(sg.level).name) + '</h3>' +
      '<p>' + ar(ps.exs) + ' تمارين · ' + ar(ps.rounds) + ' جولة · ' + mmss(ps.total) + ' · من غير أدوات</p>' +
      '<button class="btn" data-act="start" data-m="' + sg.muscle.id + '">ابدأ التمرين</button></div>';

    h += '<div class="levels">' + LEVELS.map(function (l) {
      return '<button data-act="level" data-l="' + l.id + '" aria-selected="' + (W.level === l.id) + '">' + esc(l.name) + '</button>';
    }).join('') + '</div>';

    h += '<div class="wo-grid">' + MUSCLES.map(function (m) {
      var list = m.ex[W.level];
      return '<button class="wo-card" data-act="muscle" data-m="' + m.id + '">' +
        '<span class="cnt"><b>' + ar(list.length) + '</b> تمارين</span>' +
        poseImg(m.id, W.level, 1, 'fig') +
        '<b>' + esc(m.name) + '</b><small>' + esc(m.sub) + ' · ' + mmss(planStats(m.id, W.level).total) + '</small></button>';
    }).join('') + '</div>';

    h += '<div class="wo-note">' + IC.dumbbell +
      '<span>شغال أوفلاين ومن غير أدوات. لو عندك إصابة أو مشكلة في القلب أو الضغط، استشير دكتور الأول، ووقف فورًا لو حسيت بألم.</span></div>';
    return h;
  }

  /* ---------- شاشة التمارين ---------- */
  function listView() {
    var m = muscleById(W.muscle), lv = levelById(W.level), exs = m.ex[W.level], ps = planStats(m.id, W.level);
    var h = '<div class="sec" style="padding-top:2px;padding-bottom:8px">' +
      '<button class="back" data-act="back">' + IC.back + ' كل العضلات</button>' +
      '<div class="sec-head" style="margin-bottom:2px"><h2>' + esc(m.name) + ' · ' + esc(lv.name) + '</h2>' +
      '<span class="meta">' + ar(ps.exs) + ' تمارين · ' + ar(ps.rounds) + ' جولة</span></div></div>';

    h += '<div class="wo-summaryline"><span>الوقت الكلي <b>' + mmss(ps.total) + '</b></span>' +
      '<span>الراحة <b>' + ar(exs[0].rest) + ' ث</b> بين الجولات</span><span>' + esc(lv.note) + '</span></div>';

    h += '<div class="warm">' + IC.flame + '<span>إحماء ٣ دقايق قبل ما تبدأ: دوائر ذراعين + مشي في المكان + ١٠ سكوات هادية.</span></div>';

    h += '<div class="sec" style="padding-top:0"><div class="list">' + exs.map(function (ex, i) {
      var open = W.open === i;
      var meta = ar(ex.r) + ' جولات × ' + (ex.t === 'time' ? ar(ex.v) + ' ثانية' : ar(ex.v) + ' عدّة') + ' · راحة ' + ar(ex.rest) + ' ث';
      return '<div class="ex' + (open ? ' open' : '') + '">' +
        '<button class="ex-top" data-act="toggle" data-i="' + i + '" aria-expanded="' + open + '">' +
        '<span class="ex-th">' + poseImg(m.id, W.level, i + 1, '') + '</span>' +
        '<span class="ex-b"><b>' + esc(ex.n) + '</b><small>' + meta + '</small></span>' +
        '<span class="ex-chev">' + IC.back + '</span></button>' +
        '<div class="ex-more">' +
        '<div class="row"><span class="tag">طريقة الأداء</span><span>' + esc(ex.how) + '</span></div>' +
        '<div class="row"><span class="tag bad">خطأ شائع</span><span>' + esc(ex.err) + '</span></div>' +
        '</div></div>';
    }).join('') + '</div></div>';

    h += '<div class="startbar"><button class="btn" data-act="start" data-m="' + m.id + '">ابدأ التمرين · ' + mmss(ps.total) + ' د</button></div>';
    return h;
  }

  /* ---------- المؤقت ---------- */
  var P = null, tick = null;

  function buildSteps(exs) {
    var steps = [];
    for (var ei = 0; ei < exs.length; ei++) {
      for (var r = 1; r <= exs[ei].r; r++) {
        steps.push({ t: 'work', ei: ei, round: r, dur: durOf(exs[ei]) });
        var last = (ei === exs.length - 1 && r === exs[ei].r);
        if (!last) {
          var nx = (r < exs[ei].r) ? { ei: ei, round: r + 1 } : { ei: ei + 1, round: 1 };
          steps.push({ t: 'rest', ei: ei, round: r, dur: exs[ei].rest, next: nx });
        }
      }
    }
    return steps;
  }

  function startSession(mid, level) {
    var exs = muscleById(mid).ex[level];
    P = { mid: mid, level: level, exs: exs, steps: buildSteps(exs), i: 0, left: 0, running: true, deadline: 0, started: Date.now(), spent: 0 };
    beginStep(0);
    go('player');
    loop();
  }

  function beginStep(i) {
    P.i = i;
    var st = P.steps[i];
    P.left = st.dur;
    P.deadline = Date.now() + st.dur * 1000;
  }
  function loop() {
    clearInterval(tick);
    tick = setInterval(function () {
      if (!P) return;
      if (P.running) {
        P.left = Math.max(0, (P.deadline - Date.now()) / 1000);
        if (P.left <= 0) { advance(); }
      }
      paintPlayer();
    }, 200);
  }
  function advance() {
    if (!P) return;
    var cur = P.steps[P.i];
    P.spent = (P.spent || 0) + Math.max(0, cur.dur - P.left);
    if (P.i >= P.steps.length - 1) { finish(); return; }
    beginStep(P.i + 1);
    paintPlayer();
  }
  function togglePlay() {
    if (!P) return;
    P.running = !P.running;
    if (P.running) P.deadline = Date.now() + P.left * 1000;
    paintPlayer();
  }
  function finish() {
    clearInterval(tick); tick = null;
    var spent = Math.round(P.spent || 0);
    var s = { mid: P.mid, level: P.level, at: Date.now(), total: spent, exs: P.exs.length, rounds: totalRounds(P.exs), rest: P.steps.filter(function (x) { return x.t === 'rest'; }).reduce(function (a, x) { return a + x.dur; }, 0) };
    ST.sessions = (ST.sessions || []).concat([s]).slice(-30);
    ST.doneDays[todayISO()] = 1;
    ST.muscle = P.mid; ST.level = P.level;
    saveST();
    P = null;
    go('summary', { lastSession: s });
  }

  function playerView() {
    var st = P.steps[P.i], ex = P.exs[st.ei];
    var isRest = st.t === 'rest';
    var showEx = isRest ? (st.next ? P.exs[st.next.ei] : ex) : ex;
    var nw = null;
    for (var j = P.i + 1; j < P.steps.length; j++) { if (P.steps[j].t === 'work') { nw = P.steps[j]; break; } }
    var nextEx = nw ? P.exs[nw.ei] : null;
    var nextLbl = nw ? (esc(nextEx.n) + (nw.ei === st.ei ? ' · جولة ' + ar(nw.round) : '')) : 'خلصت التمرين';
    var h = '<div class="player' + (isRest ? ' rest' : '') + '" id="player">';
    h += '<div class="pl-top"><button class="x" data-act="close" aria-label="إنهاء التمرين">' + IC.close + '</button>' +
      '<div class="who"><b>' + esc(muscleById(P.mid).name) + ' · ' + esc(levelById(P.level).name) + '</b>' +
      (isRest ? 'راحة بين الجولات' : 'التمرين ' + ar(st.ei + 1) + ' من ' + ar(P.exs.length)) + '</div>' +
      '<span class="sp"></span></div>';

    h += '<div class="pl-stage"><span class="glow"></span>' + poseImg(P.mid, P.level, P.exs.indexOf(showEx) + 1, 'fig') + '</div>';

    h += '<div class="pl-name"><h2>' + (isRest ? 'راحة' : esc(ex.n)) + '</h2><div class="p">' +
      (isRest
        ? 'بعدها: ' + nextLbl + ' · خُد نفس عميق'
        : (ex.t === 'time' ? ar(ex.v) + ' ثانية شغل' : ar(ex.v) + ' عدّة') + ' · ' + ar(ex.r) + ' جولات · راحة ' + ar(ex.rest) + ' ث') +
      '</div></div>';

    h += '<div class="pl-ringwrap"><svg class="ring" viewBox="0 0 154 154">' +
      '<circle class="track" cx="77" cy="77" r="66" fill="none" stroke-width="9"/>' +
      '<circle class="prog" cx="77" cy="77" r="66" fill="none" stroke="#06D6A0" stroke-width="9" stroke-linecap="round" stroke-dasharray="414.7" stroke-dashoffset="0"/></svg>' +
      '<div class="inner"><div class="t" id="plTime">' + mmss(P.left) + '</div>' +
      '<div class="l" id="plLbl">' + (isRest ? 'ثانية راحة' : (ex.t === 'time' ? 'ثانية' : 'وقت مقترح')) + '</div></div></div>';

    if (!isRest) h += '<div class="pl-tip"><span class="k">إزاي</span><span>' + esc(ex.how) + '</span></div>';

    h += '<div class="pl-rounds">' + Array.from({ length: ex.r }, function (_, i) {
      var cls = (i + 1 < st.round) ? 'done' : (i + 1 === st.round ? 'on' : '');
      return '<span class="dot ' + cls + '"></span>';
    }).join('') + '<span class="lbl">جولة ' + ar(st.round) + ' من ' + ar(ex.r) + '</span></div>';

    if (nextEx) {
      h += '<div class="pl-next"><span class="th">' + poseImg(P.mid, P.level, P.exs.indexOf(nextEx) + 1, '') + '</span>' +
        '<span class="tx"><small>' + (isRest ? 'بعد الراحة' : 'بعد كده') + '</small><b>' + nextLbl + '</b></span></div>';
    } else {
      h += '<div class="pl-next"><span class="th">' + IC.check + '</span>' +
        '<span class="tx"><small>آخر خطوة</small><b>اقفل الجولة الأخيرة</b></span></div>';
    }

    h += '<div class="pl-ctrl"><button class="side" data-act="prev" aria-label="السابق">' + IC.prev + '</button>' +
      '<button class="main' + (P.running ? '' : ' paused') + '" id="plMain" data-act="play" aria-label="' + (P.running ? 'إيقاف مؤقت' : 'تشغيل') + '">' + (P.running ? IC.pause : IC.play) + '</button>' +
      '<button class="side" data-act="skip" aria-label="تخطي">' + IC.skip + '</button></div>';
    h += '<div class="pl-hint">' + (P.running ? 'المؤقت شغال — اضغط الإيقاف لو محتاج بريك' : 'المؤقت واقف — اضغط التشغيل وكمّل') + '</div>';
    return h + '</div>';
  }

  function paintPlayer() {
    if (!P || W.screen !== 'player') return;
    var st = P.steps[P.i];
    var t = document.getElementById('plTime');
    if (t) t.textContent = mmss(P.left);
    var ring = document.querySelector('#player .ring .prog');
    if (ring) {
      var frac = st.dur ? Math.max(0, Math.min(1, 1 - P.left / st.dur)) : 0;
      ring.setAttribute('stroke-dashoffset', String(414.7 * frac));
    }
    var main = document.getElementById('plMain');
    if (main) main.innerHTML = P.running ? IC.pause : IC.play;
  }

  function prevStep() {
    if (!P) return;
    beginStep(Math.max(0, P.i - 1));
    if (!P.running) { P.running = true; P.deadline = Date.now() + P.left * 1000; }
    render();
  }

  /* ---------- الملخص ---------- */
  function summaryView() {
    var s = W.lastSession || (ST.sessions.length ? ST.sessions[ST.sessions.length - 1] : { mid: ST.muscle, level: ST.level, total: 0, exs: 5, rounds: 15, rest: 0 });
    var m = muscleById(s.mid), ps = planStats(s.mid, s.level);
    var h = '<div class="sum"><div class="badge">' + IC.check + '</div>' +
      '<h2>خلصت تمرين النهاردة</h2>' +
      '<div class="sub">' + esc(m.name) + ' · ' + esc(levelById(s.level).name) + ' · ' + numAr(s.at || Date.now()) + '</div>' +
      '<div class="stats">' +
      '<div class="st"><div class="k">' + IC.clock + ' الوقت الكلي</div><div class="v">' + mmss(ps.total) + '</div></div>' +
      '<div class="st"><div class="k">' + IC.dumbbell + ' التمارين</div><div class="v">' + ar(ps.exs) + '<small>تمرين</small></div></div>' +
      '<div class="st"><div class="k">' + IC.rounds + ' الجولات</div><div class="v">' + ar(ps.rounds) + '<small>جولة</small></div></div>' +
      '<div class="st"><div class="k">' + IC.rest + ' وقت الراحة</div><div class="v">' + mmss(ps.rest) + '</div></div>' +
      '</div>' +
      '<div class="saved">' + IC.check + '<span>اتسجل في «النهاردة» وفي جدول الأسبوع — تمرينك بقى <b>✓</b> لليوم ده.</span></div>' +
      '<div class="saved" style="background:rgba(6,214,160,.08);border-style:dashed">' + IC.flame + '<span>بقى عندك <b>' + ar(ST.streak) + ' أيام</b> متتالية في الخطة. كمّل كده.</span></div>' +
      '<div class="weekcap">آخر ٧ أيام</div>' +
      '<div class="week">' + lastNDays(7, 0).map(function (t) {
        var dt = new Date(t), on = !!ST.doneDays[dayKey(dt)] || !!aggDays([t]).sec, today = t === dayStart(Date.now());
        return '<div class="d' + (on ? ' on' : '') + (today ? ' today' : '') + '"><i>' + (on ? '✓' : '') + '</i>' + ar(dt.getDate()) + '</div>';
      }).join('') + '</div>' +
      '<div class="acts"><button class="btn" data-act="done">تمام</button>' +
      '<button class="btn ghost" data-act="share">' + IC.spark + ' شارك كارت التمرين</button>' +
      '<button class="btn ghost" data-act="again">تمرين تاني</button>' +
      '<button class="btn ghost" data-act="history">' + IC.chart + ' السجل</button></div></div>';
    return h;
  }


  /* ---------- سجل التمرين: بيانات حقيقية من plan90.wo.v1 ---------- */
  var KG = 70; /* وزن تقديري لحساب السعرات */
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayStart(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function kcalOf(sec) { return Math.round(4.0 * 3.5 * KG / 200 * (Math.max(0, sec) / 60)); }
  function sessionsAll() { return (ST.sessions || []).slice().sort(function (a, b) { return (a.at || 0) - (b.at || 0); }); }
  function lastNDays(n, off) { var out = [], base = dayStart(Date.now()); for (var i = n - 1; i >= 0; i--) out.push(base - (i + (off || 0)) * 86400000); return out; }
  function aggDays(days) {
    var set = {}, sec = 0, n = 0, rounds = 0;
    for (var i = 0; i < days.length; i++) set[days[i]] = 1;
    sessionsAll().forEach(function (s) { if (set[dayStart(s.at || Date.now())]) { sec += s.total || 0; n++; rounds += s.rounds || 0; } });
    return { sec: sec, n: n, rounds: rounds, kcal: kcalOf(sec) };
  }
  function streakDays() {
    var set = {};
    sessionsAll().forEach(function (s) { set[dayStart(s.at || Date.now())] = 1; });
    var base = dayStart(Date.now()), k = 0;
    if (!set[base]) base -= 86400000;
    while (set[base]) { k++; base -= 86400000; }
    return k;
  }
  function reminder() {
    var r = ST.remind || { on: false, t: '19:30' };
    if (!r.t) r.t = '19:30';
    return r;
  }
  function setReminder(patch) {
    var r = reminder();
    for (var k in patch) if (patch.hasOwnProperty(k)) r[k] = patch[k];
    ST.remind = r; saveST();
    try { if (typeof window.__p90remind === 'function') window.__p90remind(r); } catch (e) { }
  }
  var WD = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function dayName(ts) { var d = new Date(ts); return WD[d.getDay()]; }
  function numAr(ts) { var d = new Date(ts); return ar(d.getDate()) + ' ' + MONTHS[d.getMonth()]; }
  function pct(a, b) { if (!b) return a ? 100 : 0; return Math.round((a - b) / b * 100); }

  function historyView() {
    var w = aggDays(lastNDays(7, 0)), p = aggDays(lastNDays(7, 7));
    var delta = pct(w.sec, p.sec), st = streakDays(), r = reminder();
    var bars = lastNDays(7, 0).map(function (t) {
      var a = aggDays([t]);
      return { t: t, sec: a.sec, today: t === dayStart(Date.now()) };
    });
    var mx = Math.max.apply(null, bars.map(function (b) { return b.sec; }).concat([60]));
    var h = '<div class="sec" style="padding-top:2px;padding-bottom:6px">' +
      '<button class="back" data-act="back">' + IC.back + ' كل العضلات</button>' +
      '<div class="sec-head" style="margin-bottom:2px"><h2>سجل التمرين</h2>' +
      '<span class="meta">آخر ٧ أيام</span></div></div>';

    h += '<div class="hi-top">' +
      '<div class="hi-big"><div class="k">' + IC.clock + ' دقايق الأسبوع</div>' +
      '<div class="v">' + ar(Math.round(w.sec / 60)) + '<small>دقيقة</small></div></div>' +
      '<div class="hi-big"><div class="k">' + IC.flame + ' سعرات تقديرية</div>' +
      '<div class="v">' + ar(w.kcal) + '<small>سعر</small></div></div></div>';

    h += '<div class="hi-cmp ' + (delta >= 0 ? 'up' : 'down') + '">' +
      '<span class="ar">' + (delta >= 0 ? '▲' : '▼') + '</span>' +
      '<span>' + (delta >= 0 ? 'أحسن من الأسبوع اللي فات بـ ' : 'أقل من الأسبوع اللي فات بـ ') +
      '<b>' + ar(Math.abs(delta)) + '%</b></span>' +
      '<span class="sub">(' + ar(w.n) + ' تمرين مقابل ' + ar(p.n) + ')</span></div>';

    h += '<div class="hi-chart">' + bars.map(function (b) {
      var hh = Math.round(b.sec / mx * 74);
      return '<div class="col' + (b.today ? ' today' : '') + (b.sec ? ' on' : '') + '">' +
        '<i style="height:' + (b.sec ? Math.max(6, hh) : 4) + 'px"></i>' +
        '<u>' + (b.sec ? ar(Math.round(b.sec / 60)) : '·') + '</u>' +
        '<s>' + dayName(b.t) + '</s></div>';
    }).join('') + '</div>';

    var badges = [[3, '٣ أيام'], [7, '٧ أيام'], [30, '٣٠ يوم']];
    h += '<div class="hi-h">شارات</div><div class="hi-badges">' + badges.map(function (b) {
      var on = st >= b[0], prog = Math.min(st, b[0]);
      return '<div class="bd' + (on ? ' on' : '') + '"><span class="ic">' + (on ? IC.spark : IC.flame) + '</span>' +
        '<b>' + b[1] + '</b><small>' + (on ? 'اتفتحت' : ar(prog) + ' من ' + ar(b[0])) + '</small></div>';
    }).join('') + '</div>';

    h += '<div class="hi-h">تذكير التمرين</div>' +
      '<div class="hi-remind"><button class="sw' + (r.on ? ' on' : '') + '" data-act="remind" aria-pressed="' + (!!r.on) + '">' +
      '<i></i></button><span class="lb">' + (r.on ? 'شغال كل يوم' : 'مقفول') + '</span>' +
      '<input type="time" id="woRemindT" value="' + esc(r.t) + '"' + (r.on ? '' : ' disabled') + ' aria-label="وقت التذكير">' +
      '</div>' +
      '<div class="hi-note">التنبيه بيوصل من التطبيق نفسه على وقتك المختار، ومحتاج إذن الإشعارات من المتصفح.</div>';

    var rec = sessionsAll().slice(-6).reverse();
    h += '<div class="hi-h">آخر التمارين</div>';
    if (!rec.length) {
      h += '<div class="hi-empty">لسه مفيش تمارين مسجّلة. ابدأ أول تمرين وكل حاجة هتتسجل هنا لوحدها.</div>';
    } else {
      h += '<div class="hi-list">' + rec.map(function (s) {
        var m = muscleById(s.mid);
        return '<div class="row"><span class="th">' + poseImg(s.mid, s.level, 1, '') + '</span>' +
          '<span class="tx"><b>' + esc(m.name) + ' · ' + esc(levelById(s.level).name) + '</b>' +
          '<small>' + numAr(s.at) + ' · ' + ar(Math.round((s.total || 0) / 60)) + ' دقيقة · ' + ar(s.rounds || 0) + ' جولة</small></span>' +
          '<span class="kc">' + ar(kcalOf(s.total || 0)) + '<small>سعر</small></span></div>';
      }).join('') + '</div>';
    }
    return h;
  }

  /* ---------- كارت المشاركة PNG ---------- */
  function cardCanvas(s) {
    var WD2 = 1080, HD2 = 1350, c = document.createElement('canvas');
    c.width = WD2; c.height = HD2;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, WD2, HD2);
    g.addColorStop(0, '#0A1512'); g.addColorStop(.55, '#0C4137'); g.addColorStop(1, '#08231D');
    x.fillStyle = g; x.fillRect(0, 0, WD2, HD2);
    x.fillStyle = 'rgba(6,214,160,.13)';
    x.beginPath(); x.arc(WD2 - 90, 110, 250, 0, 7); x.fill();
    x.beginPath(); x.arc(40, HD2 - 30, 210, 0, 7); x.fill();
    x.direction = 'rtl'; x.textAlign = 'right';
    x.fillStyle = '#06D6A0'; x.font = '600 34px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
    x.fillText('Plan90', WD2 - 64, 100);
    x.fillStyle = '#EAF6F2'; x.font = '700 62px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
    x.fillText('خلصت تمرين النهاردة', WD2 - 64, 200);
    var m = muscleById(s.mid);
    x.fillStyle = '#93AFA8'; x.font = '500 33px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
    x.fillText(m.name + ' · ' + levelById(s.level).name + ' · ' + numAr(s.at || Date.now()), WD2 - 64, 256);
    var mins = Math.round((s.total || 0) / 60), kc = kcalOf(s.total || 0);
    var cells = [[ar(mins), 'دقيقة'], [ar(s.rounds || 0), 'جولة'], [ar(kc), 'سعر تقديري']];
    var bw = 300, bh = 176, gap = 24, y0 = 330;
    cells.forEach(function (cell, i) {
      var bx = WD2 - 64 - bw - i * (bw + gap);
      x.fillStyle = 'rgba(234,246,242,.07)';
      x.beginPath();
      if (x.roundRect) x.roundRect(bx, y0, bw, bh, 34); else x.rect(bx, y0, bw, bh);
      x.fill();
      x.fillStyle = '#06D6A0'; x.font = '700 68px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
      x.textAlign = 'center'; x.direction = 'ltr'; x.fillText(cell[0], bx + bw / 2, y0 + 96); x.direction = 'rtl';
      x.fillStyle = '#93AFA8'; x.font = '500 30px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
      x.fillText(cell[1], bx + bw / 2, y0 + 142);
    });
    x.textAlign = 'right';
    return c;
  }
  function cardWithPhoto(s, done) {
    var c = cardCanvas(s), x = c.getContext('2d');
    var f = WO_IMG[poseKey(s.mid, s.level, 1)];
    if (!f) { done(c); return; }
    var img = new Image();
    img.onload = function () {
      var maxW = 620, maxH = 660, iw = img.naturalWidth, ih = img.naturalHeight;
      var k = Math.min(maxW / iw, maxH / ih), w = iw * k, h = ih * k;
      var px = Math.round((1080 - w) / 2), py = 560 + Math.round((660 - h) / 2);
      x.save(); x.beginPath();
      if (x.roundRect) x.roundRect(px, py, w, h, 40); else x.rect(px, py, w, h);
      x.clip(); x.drawImage(img, px, py, w, h); x.restore();
      x.strokeStyle = 'rgba(6,214,160,.40)'; x.lineWidth = 3; x.beginPath();
      if (x.roundRect) x.roundRect(px, py, w, h, 40); else x.rect(px, py, w, h);
      x.stroke();
      x.direction = 'rtl'; x.textAlign = 'center';
      x.fillStyle = '#EAF6F2'; x.font = '700 42px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
      x.fillText('أوفلاين · من غير أدوات', 540, 1276);
      x.fillStyle = '#93AFA8'; x.font = '500 28px "PlexArabic","Noto Kufi Arabic",system-ui,sans-serif';
      x.fillText('Plan90 — خطة ٩٠ يوم', 540, 1322);
      done(c);
    };
    img.onerror = function () { done(c); };
    img.src = 'workout/' + f;
  }
  function WD2_() { return 1080 - 64; }
  var shareWaited = false;
  function shareCard(s) {
    try {
      if (!shareWaited && document.fonts && document.fonts.load) {
        shareWaited = true;
        try { document.fonts.load('700 68px "PlexArabic"'); } catch (e) { }
        if (!document.fonts.check('700 68px "PlexArabic"')) {
          document.fonts.ready.then(function () { shareCard(s); }, function () { shareCard(s); });
          return;
        }
      }
      var name = 'plan90-workout-' + dayKey(new Date(s.at || Date.now())) + '.png';
      cardWithPhoto(s, function (c) {
        c.toBlob(function (blob) {
          if (!blob) { toast('مش قادر أعمل الصورة'); return; }
          var f = null;
          try { f = new File([blob], name, { type: 'image/png' }); } catch (e) { }
          if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
            navigator.share({ files: [f], title: 'تمرين النهاردة' }).catch(function () { });
            return;
          }
          var url = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          toast('اتنزل كارت التمرين');
        }, 'image/png');
      });
    } catch (e) { toast('مش قادر أعمل الصورة'); }
  }

  /* ---------- الرسم ---------- */
  function paint() {
    var host = document.getElementById('woHost');
    if (!host) return;
    if (W.screen === 'muscles') host.innerHTML = musclesView();
    else if (W.screen === 'list') host.innerHTML = listView();
    else if (W.screen === 'player') host.innerHTML = playerView();
    else if (W.screen === 'history') host.innerHTML = historyView();
    else host.innerHTML = summaryView();
    document.body.classList.toggle('wo-playing', W.screen === 'player');
    paintPlayer();
  }
  function render() { paint(); }
  function go(screen, patch) {
    if (patch) for (var k in patch) if (patch.hasOwnProperty(k)) W[k] = patch[k];
    W.screen = screen;
    paint();
    if (screen !== 'player') window.scrollTo(0, 0);
  }

  function onClick(e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'muscle') { ST.muscle = b.getAttribute('data-m'); saveST(); go('list', { muscle: ST.muscle, open: -1 }); }
    else if (a === 'back') go('muscles');
    else if (a === 'level') { ST.level = b.getAttribute('data-l'); saveST(); W.level = ST.level; render(); }
    else if (a === 'toggle') { var i = +b.getAttribute('data-i'); W.open = (W.open === i ? -1 : i); render(); }
    else if (a === 'start') startSession(b.getAttribute('data-m'), ST.level);
    else if (a === 'play') togglePlay();
    else if (a === 'skip') advance();
    else if (a === 'prev') prevStep();
    else if (a === 'close') { clearInterval(tick); tick = null; P = null; document.body.classList.remove('wo-playing'); go('list', { muscle: ST.muscle }); }
    else if (a === 'done') { document.body.classList.remove('wo-playing'); if (window.__p90go) window.__p90go('today'); else go('muscles'); }
    else if (a === 'again') go('muscles');
    else if (a === 'history') go('history');
    else if (a === 'share') shareCard(W.lastSession || (ST.sessions.length ? ST.sessions[ST.sessions.length - 1] : { mid: ST.muscle, level: ST.level, total: 0, rounds: 0, at: Date.now() }));
    else if (a === 'remind') { var rr = reminder(); setReminder({ on: !rr.on }); render(); }
  }

  window.WO = {
    html: function () {
      if (W.screen !== 'player') { clearInterval(tick); tick = null; }
      return '<div class="wo-sec"><div id="woHost"></div></div>';
    },
    bind: function () {
      var host = document.getElementById('woHost');
      if (!host) return;
      if (!host.dataset.bound) {
        host.addEventListener('click', onClick);
        host.addEventListener('change', function (e) { if (e.target && e.target.id === 'woRemindT') { setReminder({ t: e.target.value, on: true }); render(); } });
        host.dataset.bound = '1';
      }
      loadST();
      if (!W.muscle) W.muscle = ST.muscle;
      paint();
    },
    unmount: function () {
      clearInterval(tick); tick = null;
      document.body.classList.remove('wo-playing');
    },
    reset: function () { W.screen = 'muscles'; W.open = -1; },
    history: function () { go('history'); },
    reminder: function () { return reminder(); },
    setReminder: function (p) { setReminder(p || {}); render(); },
    share: function () { shareCard(W.lastSession || (ST.sessions.length ? ST.sessions[ST.sessions.length - 1] : { mid: ST.muscle, level: ST.level, total: 0, rounds: 0, at: Date.now() })); }
  };
})();
