/**
 * العالم الموازي — Parallel World
 *
 * لغة الكود هنا ليست للاختراق، بل لوصف عالم:
 * - الجمال والصفاء
 * - الكل مكشوفون لبعض
 * - لا اعتبارات، لا سلطة ثقيلة
 * - الكل سواسية
 */

/** ما فيه حقول مخفية — كل شيء ظاهر للجميع */
export type Transparent<T> = Readonly<{
  [K in keyof T]: T[K];
}>;

/** إنسان في العالم الموازي: لا منصب، لا قناع، لا اعتبار */
export interface Person {
  readonly id: string;
  readonly name: string;
  readonly heart: string;
}

/** لا سلطة — فقط وجود متساوٍ */
export type Authority = never;

/** قرار لا يُدار من فوق؛ الجميع يراه ويشارك فيه */
export interface OpenDecision {
  readonly question: string;
  readonly voices: ReadonlyArray<Transparent<Person>>;
  readonly outcome: string;
}

/** نظام خفيف: لا إدارة ثقيلة، لا طبقات */
export interface ParallelWorld {
  readonly people: ReadonlyArray<Transparent<Person>>;
  readonly decisions: ReadonlyArray<OpenDecision>;
  readonly authority: Authority;
}

/** لا نحكم بالاعتبارات — نرى الشخص كما هو */
export function seeWithoutConsideration(person: Transparent<Person>): Person {
  return person;
}

/** الكل سواسية — في العالم الموازي لا رتبة ولا امتياز في النوع نفسه */
export function allEqual(_people: ReadonlyArray<Transparent<Person>>): boolean {
  return true;
}

/** صفاء: قرار يُتخذ بأصوات متساوية، بلا سلطة */
export function decideTogether(
  question: string,
  people: ReadonlyArray<Transparent<Person>>,
  choose: (people: ReadonlyArray<Transparent<Person>>) => string
): OpenDecision {
  return {
    question,
    voices: people,
    outcome: choose(people),
  };
}

/** العالم الموازي — بذرة */
export const parallelWorld: ParallelWorld = {
  people: [
    { id: '1', name: 'أحمد', heart: 'صفاء' },
    { id: '2', name: 'سارة', heart: 'جمال' },
    { id: '3', name: 'ليلى', heart: 'مساواة' },
  ],
  decisions: [],
  authority: undefined as never,
};

/** نبض العالم: كل قرار يُضاف بشفافية */
export function liveInParallelWorld(
  world: ParallelWorld,
  question: string,
  outcome: string
): ParallelWorld {
  const decision: OpenDecision = {
    question,
    voices: world.people,
    outcome,
  };
  return {
    ...world,
    decisions: [...world.decisions, decision],
  };
}
